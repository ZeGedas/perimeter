import { Test, TestingModule } from '@nestjs/testing';
import { TeritorijaService } from './teritorija.service';

describe('TeritorijaService', () => {
  let service: TeritorijaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TeritorijaService],
    }).compile();

    service = module.get<TeritorijaService>(TeritorijaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
