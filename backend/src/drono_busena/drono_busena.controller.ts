import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DronoBusenaService } from './drono_busena.service';
import { CreateDronoBusenaDto } from './dto/create-drono_busena.dto';
import { UpdateDronoBusenaDto } from './dto/update-drono_busena.dto';

@Controller('drono-busena')
export class DronoBusenaController {
  constructor(private readonly dronoBusenaService: DronoBusenaService) {}

  @Post()
  create(@Body() createDronoBusenaDto: CreateDronoBusenaDto) {
    return this.dronoBusenaService.create(createDronoBusenaDto);
  }

  @Get()
  findAll() {
    return this.dronoBusenaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dronoBusenaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDronoBusenaDto: UpdateDronoBusenaDto) {
    return this.dronoBusenaService.update(+id, updateDronoBusenaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dronoBusenaService.remove(+id);
  }
}
