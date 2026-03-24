import { Module } from '@nestjs/common';
import { NaudotojasService } from './naudotojas.service';
import { NaudotojasController } from './naudotojas.controller';

@Module({
  controllers: [NaudotojasController],
  providers: [NaudotojasService],
})
export class NaudotojasModule {}
