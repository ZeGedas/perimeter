import { forwardRef, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { NaudotojasModule } from '../naudotojas/naudotojas.module';
import { MailService } from './mail.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { Teritorija } from 'src/teritorija/entities/teritorija.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    NaudotojasModule,
    forwardRef(() => NaudotojasModule),
    TypeOrmModule.forFeature([Teritorija]),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const secret = configService.get<string>('JWT_SECRET');

        if (!secret) {
          throw new Error('JWT_SECRET is missing');
        }

        return {
          secret,
          signOptions: { expiresIn: '1d' },
        };
      },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, MailService, JwtAuthGuard],
  exports: [AuthService, JwtModule,JwtAuthGuard],
})
export class AuthModule {}