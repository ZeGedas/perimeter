import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NaudotojasController } from './naudotojas.controller';
import { NaudotojasService } from './naudotojas.service';
import { Naudotojas } from './naudotojas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Naudotojas])],
  controllers: [NaudotojasController],
  providers: [NaudotojasService],
  exports: [NaudotojasService]
})
export class NaudotojasModule {}