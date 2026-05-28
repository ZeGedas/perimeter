import { Module } from '@nestjs/common';
import { IvykisService } from './ivykis.service';
import { IvykisController } from './ivykis.controller';
import { AuthModule } from '../auth/auth.module';
import { NotificationModule } from '../email/notification.module';

@Module({
  imports: [AuthModule, NotificationModule],
  controllers: [IvykisController],
  providers: [IvykisService],
})
export class IvykisModule {}