import { Module } from '@nestjs/common';
import { IvykisService } from './ivykis.service';
import { IvykisController } from './ivykis.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule],
  controllers: [IvykisController],
  providers: [IvykisService],
})
export class IvykisModule {}