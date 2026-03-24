import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SensoriusController } from './sensorius.controller';
import { SensoriusService } from './sensorius.service';
import { Sensorius } from './sensorius.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sensorius])],
  controllers: [SensoriusController],
  providers: [SensoriusService],
  exports: [SensoriusService]
})
export class SensoriusModule {}