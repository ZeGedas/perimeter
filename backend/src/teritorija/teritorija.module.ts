import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TeritorijaController } from './teritorija.controller';
import { TeritorijaService } from './teritorija.service';
import { Teritorija } from './teritorija.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Teritorija])],
  controllers: [TeritorijaController],
  providers: [TeritorijaService],
  exports: [TeritorijaService]
})
export class TeritorijaModule {}