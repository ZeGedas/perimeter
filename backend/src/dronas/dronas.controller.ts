import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DronasService } from './dronas.service';
import { CreateDronasDto } from './dto/create-dronas.dto';
import { UpdateDronasDto } from './dto/update-dronas.dto';

@Controller('dronas')
export class DronasController {
  constructor(private readonly dronasService: DronasService) {}

  @Post()
  create(@Body() createDronasDto: CreateDronasDto) {
    return this.dronasService.create(createDronasDto);
  }

  @Get()
  findAll() {
    return this.dronasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dronasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDronasDto: UpdateDronasDto) {
    return this.dronasService.update(+id, updateDronasDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dronasService.remove(+id);
  }
}
