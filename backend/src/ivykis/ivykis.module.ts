import { Module } from '@nestjs/common';
import { IvykisService } from './ivykis.service';
import { IvykisController } from './ivykis.controller';

@Module({
  controllers: [IvykisController],
  providers: [IvykisService],
})
export class IvykisModule {}
