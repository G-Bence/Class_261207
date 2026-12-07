import { PartialType } from '@nestjs/mapped-types';
import { CreateCakeshopDto } from './create-cakeshop.dto.js';

export class UpdateCakeshopDto extends PartialType(CreateCakeshopDto) {}
