import { Module, OnModuleInit } from '@nestjs/common';
import { SensoriusService } from './sensorius.service';
import { SensoriusController } from './sensorius.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sensorius } from './entities/sensorius.entity';
import { DroneGateway } from './drone.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Sensorius])],
  controllers: [SensoriusController],
  providers: [SensoriusService, DroneGateway],
  exports: [SensoriusService, DroneGateway]
})
export class SensoriusModule implements OnModuleInit {
  constructor(private readonly sensoriusService: SensoriusService) {}

  onModuleInit() {
    console.log('📦 Sensoriaus modulis sėkmingai aktyvuotas.');
  }
}