import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TeritorijaService } from './teritorija.service';
import { CreateTeritorijaDto } from './dto/create-teritorija.dto';
import { UpdateTeritorijaDto } from './dto/update-teritorija.dto';

@Controller('teritorija')
export class TeritorijaController {
  constructor(private readonly teritorijaService: TeritorijaService) {}

  @Post()
  create(@Body() createTeritorijaDto: CreateTeritorijaDto) {
    return this.teritorijaService.create(createTeritorijaDto);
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
  update(@Param('id') id: string, @Body() updateTeritorijaDto: UpdateTeritorijaDto) {
    return this.teritorijaService.update(+id, updateTeritorijaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.teritorijaService.remove(+id);
  }
}
