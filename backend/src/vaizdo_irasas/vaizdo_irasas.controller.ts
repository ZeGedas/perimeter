import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VaizdoIrasasService } from './vaizdo_irasas.service';
import { CreateVaizdoIrasaDto } from './dto/create-vaizdo_irasa.dto';
import { UpdateVaizdoIrasaDto } from './dto/update-vaizdo_irasa.dto';

@Controller('vaizdo-irasas')
export class VaizdoIrasasController {
  constructor(private readonly vaizdoIrasasService: VaizdoIrasasService) {}

  @Post()
  create(@Body() createVaizdoIrasaDto: CreateVaizdoIrasaDto) {
    return this.vaizdoIrasasService.create(createVaizdoIrasaDto);
  }

  @Get()
  findAll() {
    return this.vaizdoIrasasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.vaizdoIrasasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVaizdoIrasaDto: UpdateVaizdoIrasaDto) {
    return this.vaizdoIrasasService.update(+id, updateVaizdoIrasaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.vaizdoIrasasService.remove(+id);
  }
}
