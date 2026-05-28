import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Req,
} from '@nestjs/common';
import { TeritorijaService } from './teritorija.service';
import { CreateTeritorijaDto } from './dto/create-teritorija.dto';
import { UpdateTeritorijaDto } from './dto/update-teritorija.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('teritorija')
@UseGuards(JwtAuthGuard)
export class TeritorijaController {
  constructor(private readonly teritorijaService: TeritorijaService) {}

  @Post()
  createOrUpdate(@Body() dto: any, @Req() req: any) {
    const userId = req.user.sub;

    if (!userId) {
      console.error('JWT nerastas vartotojo ID:', req.user);
      throw new Error('Vartotojo ID nerastas JWT');
    }
    return this.teritorijaService.upsertTeritorija(dto, userId);
  }

  @Get('my')
  @UseGuards(JwtAuthGuard)
  findMy(@Req() req: any) {
    const userId = req.user.sub;
    return this.teritorijaService.findForUser(userId);
  }
  @Get()
  findAll() {
    return this.teritorijaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.teritorijaService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateTeritorijaDto: UpdateTeritorijaDto,
  ) {
    return this.teritorijaService.update(+id, updateTeritorijaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.teritorijaService.remove(+id);
  }
}
