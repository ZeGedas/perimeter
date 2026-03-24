import { Module } from '@nestjs/common';
import { SensoriusService } from './sensorius.service';
import { SensoriusController } from './sensorius.controller';

@Module({
  controllers: [SensoriusController],
  providers: [SensoriusService],
})
export class SensoriusModule {}
