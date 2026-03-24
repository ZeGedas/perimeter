import { Test, TestingModule } from '@nestjs/testing';
import { StatusasService } from './statusas.service';

describe('StatusasService', () => {
  let service: StatusasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StatusasService],
    }).compile();

    service = module.get<StatusasService>(StatusasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
