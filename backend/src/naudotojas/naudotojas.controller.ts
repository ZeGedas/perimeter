import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { NaudotojasService } from './naudotojas.service';
import { CreateNaudotojaDto } from './dto/create-naudotoja.dto';
import { UpdateNaudotojaDto } from './dto/update-naudotoja.dto';

@Controller('naudotojas')
export class NaudotojasController {
  constructor(private readonly naudotojasService: NaudotojasService) {}

  @Post()
  create(@Body() createNaudotojaDto: CreateNaudotojaDto) {
    return this.naudotojasService.create(createNaudotojaDto);
  }

  @Get()
  findAll() {
    return this.naudotojasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.naudotojasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateNaudotojaDto: UpdateNaudotojaDto) {
    return this.naudotojasService.update(+id, updateNaudotojaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.naudotojasService.remove(+id);
  }
}
