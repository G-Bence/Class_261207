import { Module } from '@nestjs/common';
import { CakeshopService } from './cakeshop.service.js';
import { CakeshopController } from './cakeshop.controller.js';

@Module({
  controllers: [CakeshopController],
  providers: [CakeshopService],
})
export class CakeshopModule {}
