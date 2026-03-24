import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DronoBusenaController } from './drono_busena.controller';
import { DronoBusenaService } from './drono_busena.service';
import { DronoBusena } from './drono_busena.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([DronoBusena])
  ],
  controllers: [DronoBusenaController],
  providers: [DronoBusenaService],
  exports: [DronoBusenaService]
})
export class DronoBusenaModule {}