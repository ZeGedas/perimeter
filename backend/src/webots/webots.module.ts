import { Module } from '@nestjs/common';
import { WebotsController } from './webots.controller';
import { WebotsGateway } from './webots.gateway';

@Module({
  controllers: [WebotsController],
  providers: [WebotsGateway],
  exports: [WebotsGateway],
})
export class WebotsModule {}