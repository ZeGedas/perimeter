import { Test, TestingModule } from '@nestjs/testing';
import { IvykisService } from './ivykis.service';

describe('IvykisService', () => {
  let service: IvykisService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IvykisService],
    }).compile();

    service = module.get<IvykisService>(IvykisService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
