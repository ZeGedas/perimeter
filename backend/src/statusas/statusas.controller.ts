import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { StatusasService } from './statusas.service';
import { CreateStatusaDto } from './dto/create-statusa.dto';
import { UpdateStatusaDto } from './dto/update-statusa.dto';

@Controller('statusas')
export class StatusasController {
  constructor(private readonly statusasService: StatusasService) {}

  @Post()
  create(@Body() createStatusaDto: CreateStatusaDto) {
    return this.statusasService.create(createStatusaDto);
  }

  @Get()
  findAll() {
    return this.statusasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.statusasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateStatusaDto: UpdateStatusaDto) {
    return this.statusasService.update(+id, updateStatusaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.statusasService.remove(+id);
  }
}
