import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Sensorius } from './entities/sensorius.entity';
import axios from 'axios';
import * as crypto from 'crypto';
import { CreateSensoriusDto } from './dto/create-sensorius.dto';
import { DroneGateway } from '../sensorius/drone.gateway';

@Injectable()
export class SensoriusService implements OnModuleInit, OnModuleDestroy {
  private readonly accessId: string;
  private readonly accessSecret: string;
  private readonly deviceId: string;
  private readonly baseUrl = 'https://openapi.tuyaeu.com';

  private pollingInterval!: NodeJS.Timeout;
  private accessToken: string | null = null;
  private tokenExpiresAt: number = 0;

  constructor(
    @InjectRepository(Sensorius)
    private readonly sensoriusRepository: Repository<Sensorius>,
    private readonly configService: ConfigService,
    private readonly dataSource: DataSource,
    private readonly droneGateway: DroneGateway, 
  ) {
    this.accessId = this.configService.get<string>('TUYA_ACCESS_ID')!;
    this.accessSecret = this.configService.get<string>('TUYA_ACCESS_SECRET')!;
    this.deviceId = this.configService.get<string>('TUYA_DEVICE_ID')!;
  }

  onModuleInit() {
    console.log('🚀 Pradedamas Tuya HTTP Polling...');
    this.startPolling();
  }

  private async getValidToken(): Promise<string> {
    if (this.accessToken && Date.now() < this.tokenExpiresAt) {
      return this.accessToken;
    }

    const t = Date.now().toString();
    const nonce = '';
    const httpMethod = 'GET';
    const url = '/v1.0/token?grant_type=1';

    // 1. Content-SHA256 (kadangi body tuščias, visada toks)
    const contentSha256 =
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

    // 2. stringToSign struktūra: HTTPMethod + \n + Content-SHA256 + \n + Headers + \n + URL
    // Kadangi Headers šiuo atveju (token gavimui) neturime, paliekame tuščią (arba tik \n)
    const stringToSign = `${httpMethod}\n${contentSha256}\n\n${url}`;

    // 3. Galutinis 'str': client_id + t + nonce + stringToSign
    const str = this.accessId + t + nonce + stringToSign;

    // 4. Hash'iname su HMAC-SHA256 ir konvertuojame į didžiąsias raides
    const sign = crypto
      .createHmac('sha256', this.accessSecret)
      .update(str)
      .digest('hex')
      .toUpperCase();

    const response = await axios.get(`${this.baseUrl}${url}`, {
      headers: {
        client_id: this.accessId,
        sign: sign,
        sign_method: 'HMAC-SHA256',
        t: t,
        nonce: nonce,
      },
    });

    if (response.data && response.data.success) {
      this.accessToken = response.data.result.access_token;
      this.tokenExpiresAt =
        Date.now() + response.data.result.expire_time * 1000 - 60000;
      return this.accessToken!;
    } else {
      throw new Error(`Klaida: ${response.data.code} - ${response.data.msg}`);
    }
  }

  private startPolling() {
    this.pollingInterval = setInterval(async () => {
      try {
        const token = await this.getValidToken();
        const t = Date.now().toString();
        const nonce = ''; // Jei nenaudojame
        const httpMethod = 'GET';
        const path = `/v1.0/devices/${this.deviceId}/status`;

        // 1. General Business API sign stringo struktūra:
        // client_id + access_token + t + nonce + stringToSign
        // stringToSign = HTTPMethod + "\n" + Content-SHA256 + "\n" + "" + "\n" + URL

        const contentSha256 =
          'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
        const stringToSign = `${httpMethod}\n${contentSha256}\n\n${path}`;
        const str = this.accessId + token + t + nonce + stringToSign;

        const sign = crypto
          .createHmac('sha256', this.accessSecret)
          .update(str)
          .digest('hex')
          .toUpperCase();

        const res = await axios.get(`${this.baseUrl}${path}`, {
          headers: {
            access_token: token,
            client_id: this.accessId,
            sign: sign,
            sign_method: 'HMAC-SHA256',
            t: t,
            nonce: nonce,
          },
        });

        const status = res.data?.result;
        console.log('[DEBUG] Tuya atsakymas:', JSON.stringify(res.data));

        if (Array.isArray(status)) {
          const pir = status.find((s: any) => s.code === 'pir');
          const battery = status.find(
            (s: any) => s.code === 'battery_percentage',
          );

          if (battery !== undefined) {
            await this.sensoriusRepository.update(
              { tuyaDeviceId: this.deviceId },
              {
                baterija: battery.value.toString(),
              },
            );
          }

          if (pir?.value === 'pir')
            await this.handleMotionDetected(this.deviceId);
          else await this.handleNoMotion(this.deviceId);
        }
      } catch (e: any) {
        console.error('[DEBUG] Polling klaida:', e.response?.data?.msg || e.message);
      }
    }, 5000);
  }

  private async handleMotionDetected(devId: string) {
    const sensoriai = await this.sensoriusRepository.find({
      where: { tuyaDeviceId: devId },
    });

    if (sensoriai.length === 0) return;

    for (const s of sensoriai) {
      const aktyvusIvykis = await this.dataSource.query(
        `SELECT ivykioID FROM ivykis WHERE fk_sensorius = ? AND pabaigos_laikas IS NULL LIMIT 1`,
        [s.daviklioID],
      );

      if (aktyvusIvykis.length > 0) {
        console.log(
          `[DEBUG] Sensorius ${s.daviklioID} jau turi aktyvų įvykį, ignoruojame.`,
        );
        return;
      }

      try {
        await this.sensoriusRepository.update(s.daviklioID, { fk_statusas: 2 });

        await this.dataSource.query(
          `INSERT INTO ivykis (pradzios_laikas, fk_sensorius) VALUES (NOW(), ?)`,
          [s.daviklioID],
        );

        console.log(
          `[DEBUG] Naujas įvykis sukurtas sensoriui: ${s.daviklioID}`,
        );

        // DRONO SUŽADINIMAS
        try {
          console.log('[DEBUG] Naujas įvykis sukurtas sensoriui:', s.daviklioID);

        // SIUNČIAM SIGNALĄ FRONTENDUI
        this.droneGateway.emitDroneRequest({
          sensorId: s.daviklioID,
          x: 33,
          y: -32,
        });

          console.log('[DEBUG] Dronas išsiųstas į koordinatę (33, -32)');
        } catch (err) {
          console.error('[DEBUG] Nepavyko paleisti drono:', err);
        }

        setTimeout(async () => {
          try {
            await this.sensoriusRepository.update(s.daviklioID, {
              fk_statusas: 1,
            });
            await this.dataSource.query(
              `UPDATE ivykis SET pabaigos_laikas = NOW() 
             WHERE fk_sensorius = ? AND pabaigos_laikas IS NULL 
             ORDER BY ivykioID DESC LIMIT 1`,
              [s.daviklioID],
            );
          } catch (err) {
            console.error('[DEBUG] Klaida baigiant įvykį:', err);
          }
        }, 100000);
      } catch (dbErr) {
        console.error(`[DEBUG] Kritinė klaida įrašant įvykį:`, dbErr);
      }
    }
  }

  private async handleNoMotion(devId: string) {
    const sensorius = await this.sensoriusRepository.findOne({
      where: { tuyaDeviceId: devId },
    });

    if (sensorius) {
      await this.sensoriusRepository.update(sensorius.daviklioID, {
        fk_statusas: 1,
      });

      const updateResult = await this.dataSource.query(
        `UPDATE ivykis 
       SET pabaigos_laikas = NOW() 
       WHERE fk_sensorius = ? AND pabaigos_laikas IS NULL`,
        [sensorius.daviklioID],
      );
    }
  }

  // --- CRUD metodai ---
  async findAll() {
    return await this.sensoriusRepository.find({ relations: ['statusas'] });
  }
  async findOne(id: number) {
    return await this.sensoriusRepository.findOne({
      where: { daviklioID: id },
      relations: ['statusas'],
    });
  }
  async create(dto: CreateSensoriusDto) {
    const naujasSensorius = this.sensoriusRepository.create({
      tuyaDeviceId: dto.tuyaDeviceId,
      pavadinimas: dto.pavadinimas,
      tipas: dto.tipas,
      fk_teritorija: dto.fk_teritorija,
      fk_statusas: dto.fk_statusas ?? 1,
      koordinates: dto.koordinates,
      top: dto.top,
      left: dto.left,
    });

    return await this.sensoriusRepository.save(naujasSensorius);
  }
  async update(id: number, dto: any) {
    return await this.sensoriusRepository.update({ daviklioID: id }, dto);
  }
  async remove(id: number) {
    return await this.sensoriusRepository.delete({ daviklioID: id });
  }

  onModuleDestroy() {
    clearInterval(this.pollingInterval);
  }
}
