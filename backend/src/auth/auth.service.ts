import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'node:crypto';
import { NaudotojasService } from '../naudotojas/naudotojas.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { MailService } from './mail.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teritorija } from '../teritorija/entities/teritorija.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly naudotojasService: NaudotojasService,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
    @InjectRepository(Teritorija)
    private readonly teritorijaRepository: Repository<Teritorija>,
  ) {}

  async register(registerDto: RegisterDto) {
    const email = registerDto.el_pastas.trim().toLowerCase();

    const existingUser = await this.naudotojasService.findByEmail(email);
    if (existingUser) {
      throw new BadRequestException('Naudotojas su tokiu el. paštu jau egzistuoja');
    }

    const hashedPassword = await bcrypt.hash(registerDto.slaptazodis, 10);

    const createdUser = await this.naudotojasService.create({
      ...registerDto,
      el_pastas: email,
      slaptazodis: hashedPassword,
      fk_role: registerDto.fk_role ?? 1, // pakeisti i paprasto naudotojo role ID
    });

    try {
      await this.teritorijaRepository.save({
        pavadinimas: 'Mano teritorija',
        house_top: '50%',
        house_left: '50%',
        fk_naudotojas: createdUser.vartotojoID, // Naudojam ką tik sukurto vartotojo ID
      });
    } catch (error) {
      console.error('Klaida kuriant teritoriją:', error);
    }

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

  async forgotPassword(dto: ForgotPasswordDto) {
  const email = dto.el_pastas.trim().toLowerCase();
  const user = await this.naudotojasService.findByEmail(email);

  if (!user) {
    return {
      message: 'Jei toks el. paštas egzistuoja, slaptažodžio atkūrimo laiškas išsiųstas.',
    };
  }

  const token = randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 min

  user.resetPasswordToken = token;
  user.resetPasswordExpires = expires;

  await this.naudotojasService.save(user);

  /*const resetUrl = `${
    process.env.FRONTEND_URL || 'http://localhost:5173'
  }/reset-password?token=${token}`;

  return {
    message: 'Jei toks el. paštas egzistuoja, slaptažodžio atstatymo nuoroda buvo sugeneruota.',
    resetUrl, // keep this only for development
  };*/

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;

  await this.mailService.sendPasswordResetEmail(user.el_pastas, resetUrl);

  return {
    message: 'Jei toks el. paštas egzistuoja, slaptažodžio atkūrimo laiškas išsiųstas.',
  };
}


async resetPassword(dto: ResetPasswordDto) {
  const user = await this.naudotojasService.findByResetToken(dto.token);

  if (
    !user ||
    !user.resetPasswordExpires ||
    new Date(user.resetPasswordExpires).getTime() < Date.now()
  ) {
    throw new BadRequestException('Neteisingas arba pasibaigęs slaptažodžio atkūrimo žetonas');
  }

  const hashedPassword = await bcrypt.hash(dto.newPassword, 10);

  user.slaptazodis = hashedPassword;
  user.resetPasswordToken = String(null);
  user.resetPasswordExpires = null;

  await this.naudotojasService.save(user);

  return {
    message: 'Slaptažodis sėkmingai atnaujintas',
  };
}
}
