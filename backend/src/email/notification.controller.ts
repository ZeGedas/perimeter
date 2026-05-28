import { Body, Controller, Post } from '@nestjs/common';
import { NotificationService } from '../email/dto/notification.service';
import { SendTestEmailDto } from '../email/dto/send-test-email.dto';

@Controller('notifications')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post('test-email')
  sendTestEmail(@Body() dto: SendTestEmailDto) {
    return this.notificationService.sendTestEmail(dto.email);
  }

  @Post('perimeter-alert')
  sendPerimeterAlert(
    @Body()
    body: {
      eventId: number;
    },
  ) {
    return this.notificationService.sendPerimeterAlert(body.eventId);
  }
}