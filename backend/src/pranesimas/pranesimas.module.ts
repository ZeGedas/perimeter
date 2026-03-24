import { Module } from '@nestjs/common';
import { PranesimasService } from './pranesimas.service';
import { PranesimasController } from './pranesimas.controller';

@Module({
  controllers: [PranesimasController],
  providers: [PranesimasService],
})
export class PranesimasModule {}
