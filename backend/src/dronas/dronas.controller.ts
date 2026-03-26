import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { DronasService } from './dronas.service';
import { CreateDronasDto } from './dto/create-dronas.dto';
import { UpdateDronasDto } from './dto/update-dronas.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('dronas')
export class DronasController {
  constructor(private readonly dronasService: DronasService) {}

  @UseGuards(JwtAuthGuard)
  @Get('my-drone')
  async findMyDrone(@Request() req) {
    return await this.dronasService.findByUserId(req.user.userId);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDronasDto: UpdateDronasDto, @Request() req) {
    return await this.dronasService.update(+id, updateDronasDto);
  }


  @Post()
  async create(@Body() createDronasDto: CreateDronasDto) {
    return await this.dronasService.create(createDronasDto);
  }

  @Get()
  async findAll() {
    return await this.dronasService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.dronasService.findOne(+id);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return await this.dronasService.remove(+id);
  }
}
