import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ConfigModule } from '@nestjs/config';
import { CakesModule } from './cakes/cakes.module.js';
import { CakeshopModule } from './cakeshop/cakeshop.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), CakesModule, CakeshopModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
