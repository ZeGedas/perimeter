import { Module } from '@nestjs/common';
import { VaizdoIrasasService } from './vaizdo_irasas.service';
import { VaizdoIrasasController } from './vaizdo_irasas.controller';

@Module({
  controllers: [VaizdoIrasasController],
  providers: [VaizdoIrasasService],
})
export class VaizdoIrasasModule {}
