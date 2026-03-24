import { Test, TestingModule } from '@nestjs/testing';
import { DronasService } from './dronas.service';

describe('DronasService', () => {
  let service: DronasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DronasService],
    }).compile();

    service = module.get<DronasService>(DronasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
