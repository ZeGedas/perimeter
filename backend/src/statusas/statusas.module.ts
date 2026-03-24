import { Module } from '@nestjs/common';
import { StatusasService } from './statusas.service';
import { StatusasController } from './statusas.controller';

@Module({
  controllers: [StatusasController],
  providers: [StatusasService],
})
export class StatusasModule {}
