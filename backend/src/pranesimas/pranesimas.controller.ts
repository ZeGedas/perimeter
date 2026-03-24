import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PranesimasService } from './pranesimas.service';
import { CreatePranesimaDto } from './dto/create-pranesima.dto';
import { UpdatePranesimaDto } from './dto/update-pranesima.dto';

@Controller('pranesimas')
export class PranesimasController {
  constructor(private readonly pranesimasService: PranesimasService) {}

  @Post()
  create(@Body() createPranesimaDto: CreatePranesimaDto) {
    return this.pranesimasService.create(createPranesimaDto);
  }

  @Get()
  findAll() {
    return this.pranesimasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pranesimasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePranesimaDto: UpdatePranesimaDto) {
    return this.pranesimasService.update(+id, updatePranesimaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.pranesimasService.remove(+id);
  }
}
