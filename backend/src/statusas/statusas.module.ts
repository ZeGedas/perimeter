import { Module } from '@nestjs/common';
import { StatusasService } from './statusas.service';
import { StatusasController } from './statusas.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Statusas } from './entities/statusas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Statusas])],
  controllers: [StatusasController],
  providers: [StatusasService],
  exports: [StatusasService, TypeOrmModule.forFeature([Statusas])],
})
export class StatusasModule {}
