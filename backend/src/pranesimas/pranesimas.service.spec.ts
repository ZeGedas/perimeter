import { Test, TestingModule } from '@nestjs/testing';
import { PranesimasService } from './pranesimas.service';

describe('PranesimasService', () => {
  let service: PranesimasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PranesimasService],
    }).compile();

    service = module.get<PranesimasService>(PranesimasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
