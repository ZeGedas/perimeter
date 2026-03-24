import { Test, TestingModule } from '@nestjs/testing';
import { SensoriusService } from './sensorius.service';

describe('SensoriusService', () => {
  let service: SensoriusService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SensoriusService],
    }).compile();

    service = module.get<SensoriusService>(SensoriusService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
