import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { NaudotojasService } from '../naudotojas/naudotojas.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly naudotojasService: NaudotojasService,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const email = registerDto.el_pastas.trim().toLowerCase();

    const existingUser = await this.naudotojasService.findByEmail(email);
    if (existingUser) {
      throw new BadRequestException('Naudotojas su tokiu el. paštu jau egzistuoja');
    }

    const hashedPassword = await bcrypt.hash(registerDto.slaptazodis, 10);

    const createdUser = await this.naudotojasService.create({//-------------------------
      ...registerDto,
      el_pastas: email,
      slaptazodis: hashedPassword,
      fk_role: registerDto.fk_role ?? 1, // pakeisti i paprasto naudotojo role ID
    });

    const payload = {
      sub: createdUser.vartotojoID,
      email: createdUser.el_pastas,
      role: createdUser.fk_role,
    };

    const access_token = await this.jwtService.signAsync(payload);

    return {
      message: 'Registracija sėkminga',
      access_token,
      user: {
        vartotojoID: createdUser.vartotojoID,
        vardas: createdUser.vardas,
        pavarde: createdUser.pavarde,
        el_pastas: createdUser.el_pastas,
        tel_numeris: createdUser.tel_numeris,
        fk_role: createdUser.fk_role,
        fk_teritorija: createdUser.fk_teritorija,
      },
    };
  }

  async login(loginDto: LoginDto) {
    const email = loginDto.el_pastas.trim().toLowerCase();
    const user = await this.naudotojasService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Neteisingas el. paštas arba slaptažodis');
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.slaptazodis,
      user.slaptazodis,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Neteisingas el. paštas arba slaptažodis');
    }

    const payload = {
      sub: user.vartotojoID,
      email: user.el_pastas,
      role: user.fk_role,
    };

    const access_token = await this.jwtService.signAsync(payload);

    return {
      message: 'Prisijungimas sėkmingas',
      access_token,
      user: {
        vartotojoID: user.vartotojoID,
        vardas: user.vardas,
        pavarde: user.pavarde,
        el_pastas: user.el_pastas,
        tel_numeris: user.tel_numeris,
        fk_role: user.fk_role,
        fk_teritorija: user.fk_teritorija,
      },
    };
  }

  async changePassword(userId: number, currentPassword: string, newPassword: string) {
    const user = await this.naudotojasService.findOne(userId);

    const isCurrentPasswordValid = await bcrypt.compare(
      currentPassword,
      user.slaptazodis,
    );

    if (!isCurrentPasswordValid) {
      throw new UnauthorizedException('Dabartinis slaptažodis neteisingas');
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    await this.naudotojasService.update(userId, {
      slaptazodis: hashedNewPassword,
    });

    return { message: 'Slaptažodis sėkmingai pakeistas' };
  }
}
