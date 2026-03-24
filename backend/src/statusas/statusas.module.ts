import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatusasController } from './statusas.controller';
import { StatusasService } from './statusas.service';
import { Statusas } from './statusas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Statusas])],
  controllers: [StatusasController],
  providers: [StatusasService],
  exports: [StatusasService]
})
export class StatusasModule {}