import { Test, TestingModule } from '@nestjs/testing';
import { CakeshopController } from './cakeshop.controller.js';
import { CakeshopService } from './cakeshop.service.js';

describe('CakeshopController', () => {
  let controller: CakeshopController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CakeshopController],
      providers: [CakeshopService],
    }).compile();

    controller = module.get<CakeshopController>(CakeshopController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
