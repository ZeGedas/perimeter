import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PranesimasController } from './pranesimas.controller';
import { PranesimasService } from './pranesimas.service';
import { Pranesimas } from './pranesimas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pranesimas])],
  controllers: [PranesimasController],
  providers: [PranesimasService],
  exports: [PranesimasService]
})
export class PranesimasModule {}