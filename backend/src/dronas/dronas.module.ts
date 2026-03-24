import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DronasController } from './dronas.controller';
import { DronasService } from './dronas.service';
import { Dronas } from './dronas.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Dronas])
  ],
  controllers: [DronasController],
  providers: [DronasService],
  exports: [DronasService],
})
export class DronasModule {}