import { Module } from '@nestjs/common';
import { DronasService } from './dronas.service';
import { DronasController } from './dronas.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dronas } from './entities/dronas.entity';
import { DronoBusena } from 'src/drono_busena/entities/drono_busena.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Dronas, DronoBusena]),
    AuthModule,
  ],
  controllers: [DronasController],
  providers: [DronasService],
})
export class DronasModule {}
