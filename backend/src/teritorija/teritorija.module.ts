import { Module } from '@nestjs/common';
import { TeritorijaService } from './teritorija.service';
import { TeritorijaController } from './teritorija.controller';
import { Teritorija } from './entities/teritorija.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sensorius } from '../sensorius/entities/sensorius.entity';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Teritorija, Sensorius]), AuthModule],
  controllers: [TeritorijaController],
  providers: [TeritorijaService],
})
export class TeritorijaModule {}
