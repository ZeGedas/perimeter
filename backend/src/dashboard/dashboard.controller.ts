import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { DashboardService } from './/dashboard.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('summary')
  getSummary(@Req() req) { // Pridėk req čia
    const userId = req.user.sub;
    return this.dashboardService.getSummary(userId);
  }
}