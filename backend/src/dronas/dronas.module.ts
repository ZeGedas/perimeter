import { Module } from '@nestjs/common';
import { DronasService } from './dronas.service';
import { DronasController } from './dronas.controller';

@Module({
  controllers: [DronasController],
  providers: [DronasService],
})
export class DronasModule {}
