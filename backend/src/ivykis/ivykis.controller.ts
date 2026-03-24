import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IvykisService } from './ivykis.service';
import { CreateIvykiDto } from './dto/create-ivyki.dto';
import { UpdateIvykiDto } from './dto/update-ivyki.dto';

@Controller('ivykis')
export class IvykisController {
  constructor(private readonly ivykisService: IvykisService) {}

  @Post()
  create(@Body() createIvykiDto: CreateIvykiDto) {
    return this.ivykisService.create(createIvykiDto);
  }

  @Get()
  findAll() {
    return this.ivykisService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ivykisService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateIvykiDto: UpdateIvykiDto) {
    return this.ivykisService.update(+id, updateIvykiDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ivykisService.remove(+id);
  }
}
