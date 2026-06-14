import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SensoriusService } from './sensorius.service';
import { CreateSensoriusDto } from './dto/create-sensorius.dto';
import { UpdateSensoriusDto } from './dto/update-sensorius.dto';

@Controller('sensorius')
export class SensoriusController {
  constructor(private readonly sensoriusService: SensoriusService) {}

  @Post()
  create(@Body() createSensoriusDto: CreateSensoriusDto) {
    return this.sensoriusService.create(createSensoriusDto);
  }

  @Get()
  findAll() {
    return this.sensoriusService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sensoriusService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSensoriusDto: UpdateSensoriusDto) {
    return this.sensoriusService.update(+id, updateSensoriusDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sensoriusService.remove(+id);
  }
  
}
