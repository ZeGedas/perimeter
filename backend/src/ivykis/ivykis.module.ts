import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IvykisController } from './ivykis.controller';
import { IvykisService } from './ivykis.service';
import { Ivykis } from './ivykis.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ivykis])],
  controllers: [IvykisController],
  providers: [IvykisService],
  exports: [IvykisService]
})
export class IvykisModule {}