import { Module } from '@nestjs/common';
import { TeritorijaService } from './teritorija.service';
import { TeritorijaController } from './teritorija.controller';

@Module({
  controllers: [TeritorijaController],
  providers: [TeritorijaService],
})
export class TeritorijaModule {}
