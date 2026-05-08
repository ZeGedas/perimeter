import { Module } from '@nestjs/common';
import { WebotsController } from './webots.controller';

@Module({
  controllers: [WebotsController],
})
export class WebotsModule {}