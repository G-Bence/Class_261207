import { Injectable } from '@nestjs/common';
import { CreateCakeshopDto } from './dto/create-cakeshop.dto.js';
import { UpdateCakeshopDto } from './dto/update-cakeshop.dto.js';

@Injectable()
export class CakeshopService {
  create(createCakeshopDto: CreateCakeshopDto) {
    return 'This action adds a new cakeshop';
  }

  findAll() {
    return `This action returns all cakeshop`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cakeshop`;
  }

  update(id: number, updateCakeshopDto: UpdateCakeshopDto) {
    return `This action updates a #${id} cakeshop`;
  }

  remove(id: number) {
    return `This action removes a #${id} cakeshop`;
  }
}
