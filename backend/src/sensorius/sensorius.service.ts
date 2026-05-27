import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sensorius } from './entities/sensorius.entity';
import axios from 'axios';
import * as crypto from 'crypto';

@Injectable()
export class SensoriusService implements OnModuleInit, OnModuleDestroy {
  private readonly accessId = 'c4ryva94mycvwd9qvgjk';
  private readonly accessSecret = '5ae03e13e05144258da8edb2728c0da4';
  private readonly baseUrl = 'https://openapi.tuyaeu.com';
  private readonly deviceId = 'bf5c039c5b6ac8b48fw2k6';

  private pollingInterval!: NodeJS.Timeout;
  private accessToken: string | null = null;
  private tokenExpiresAt: number = 0;

  constructor(
    @InjectRepository(Sensorius)
    private readonly sensoriusRepository: Repository<Sensorius>,
  ) {}

  onModuleInit() {
    console.log('🚀 Pradedamas Tuya HTTP Polling...');
    this.startPolling();
  }

  private async getValidToken(): Promise<string> {
    if (this.accessToken && Date.now() < this.tokenExpiresAt) {
      return this.accessToken;
    }

    const t = Date.now().toString();
    const nonce = "";
    const httpMethod = "GET";
    const url = "/v1.0/token?grant_type=1";
    
    // 1. Content-SHA256 (kadangi body tuščias, visada toks)
    const contentSha256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
    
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
        nonce: nonce
      }
    });

    if (response.data && response.data.success) {
      this.accessToken = response.data.result.access_token;
      this.tokenExpiresAt = Date.now() + (response.data.result.expire_time * 1000) - 60000;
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
        const nonce = ""; // Jei nenaudojame
        const httpMethod = "GET";
        const path = `/v1.0/devices/${this.deviceId}/status`;
        
        // 1. General Business API sign stringo struktūra:
        // client_id + access_token + t + nonce + stringToSign
        // stringToSign = HTTPMethod + "\n" + Content-SHA256 + "\n" + "" + "\n" + URL
        
        const contentSha256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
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
            nonce: nonce
          },
        });

        const status = res.data?.result;
        console.log('📦 Tuya atsakymas:', JSON.stringify(res.data));

        if (Array.isArray(status)) {
            const pir = status.find((s: any) => s.code === 'pir');
            if (pir?.value === 'pir') await this.handleMotionDetected(this.deviceId);
            else await this.handleNoMotion(this.deviceId);
        }
      } catch (e: any) {
        console.error('❌ Polling klaida:', e.response?.data?.msg || e.message);
      }
    }, 5000);
  }

  private async handleMotionDetected(devId: string) {
    console.log(`🚨 Judesys aptiktas: ${devId}`);
    await this.sensoriusRepository.update(
      { daviklioID: 1 },
      { fk_statusas: 2 },
    );
    setTimeout(
      async () =>
        await this.sensoriusRepository.update(
          { daviklioID: 1 },
          { fk_statusas: 1 },
        ),
      10000,
    );
  }

  private async handleNoMotion(devId: string) {
    console.log(`🚨 Judesys neaptiktas: ${devId}`);
    await this.sensoriusRepository.update(
      { daviklioID: 1 },
      { fk_statusas: 1 },
    );
    setTimeout(
      async () =>
        await this.sensoriusRepository.update(
          { daviklioID: 1 },
          { fk_statusas: 1 },
        ),
    );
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
  async create(dto: any) {
    return await this.sensoriusRepository.save(
      this.sensoriusRepository.create(dto),
    );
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
