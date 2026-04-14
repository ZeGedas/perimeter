import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { EmailRecipientsService } from './email-recipients.service';
import { CreateEmailRecipientDto } from '../email/dto/create-email-recipient.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('email-recipients')
export class EmailRecipientsController {
  constructor(private readonly recipientsService: EmailRecipientsService) {}

  @Get()
  findAll(@Req() req) {
    return this.recipientsService.findAllForUser(req.user.sub);
  }

  @Post()
  create(@Req() req, @Body() dto: CreateEmailRecipientDto) {
    return this.recipientsService.create(dto, req.user.sub);
  }

  @Delete(':id')
  remove(@Req() req, @Param('id', ParseIntPipe) id: number) {
    return this.recipientsService.remove(id, req.user.sub);
  }
}