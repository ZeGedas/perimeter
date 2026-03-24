import { Module } from '@nestjs/common';
import { DronoBusenaService } from './drono_busena.service';
import { DronoBusenaController } from './drono_busena.controller';

@Module({
  controllers: [DronoBusenaController],
  providers: [DronoBusenaService],
})
export class DronoBusenaModule {}
