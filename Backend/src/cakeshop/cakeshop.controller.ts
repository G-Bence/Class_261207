import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CakeshopService } from './cakeshop.service.js';
import { CreateCakeshopDto } from './dto/create-cakeshop.dto.js';
import { UpdateCakeshopDto } from './dto/update-cakeshop.dto.js';

@Controller('cakeshop')
export class CakeshopController {
  constructor(private readonly cakeshopService: CakeshopService) {}

  @Post()
  create(@Body() createCakeshopDto: CreateCakeshopDto) {
    return this.cakeshopService.create(createCakeshopDto);
  }

  @Get()
  findAll() {
    return this.cakeshopService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cakeshopService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCakeshopDto: UpdateCakeshopDto) {
    return this.cakeshopService.update(+id, updateCakeshopDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cakeshopService.remove(+id);
  }
}
