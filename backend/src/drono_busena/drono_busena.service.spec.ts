import { Test, TestingModule } from '@nestjs/testing';
import { DronoBusenaService } from './drono_busena.service';

describe('DronoBusenaService', () => {
  let service: DronoBusenaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DronoBusenaService],
    }).compile();

    service = module.get<DronoBusenaService>(DronoBusenaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
