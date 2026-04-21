import { Module } from '@nestjs/common';
import { SensoriusService } from './sensorius.service';
import { SensoriusController } from './sensorius.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sensorius } from './entities/sensorius.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sensorius])],
  controllers: [SensoriusController],
  providers: [SensoriusService],
  exports: [SensoriusService]
})
export class SensoriusModule {}
