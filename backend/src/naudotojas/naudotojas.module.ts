import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NaudotojasController } from './naudotojas.controller';
import { Naudotojas } from './entities/naudotojas.entity';
import { NaudotojasService } from './naudotojas.service';

@Module({
  imports: [TypeOrmModule.forFeature([Naudotojas])],
  controllers: [NaudotojasController],
  providers: [NaudotojasService],
  exports: [NaudotojasService],
})
export class NaudotojasModule {}
