import { Test, TestingModule } from '@nestjs/testing';
import { CakeshopService } from './cakeshop.service.js';

describe('CakeshopService', () => {
  let service: CakeshopService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CakeshopService],
    }).compile();

    service = module.get<CakeshopService>(CakeshopService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
