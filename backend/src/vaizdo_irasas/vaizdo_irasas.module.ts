import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VaizdoIrasasController } from './vaizdo_irasas.controller';
import { VaizdoIrasasService } from './vaizdo_irasas.service';
import { VaizdoIrasas } from './vaizdo_irasas.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VaizdoIrasas])],
  controllers: [VaizdoIrasasController],
  providers: [VaizdoIrasasService],
  exports: [VaizdoIrasasService]
})
export class VaizdoIrasasModule {}