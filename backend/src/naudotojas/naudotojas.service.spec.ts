import { Test, TestingModule } from '@nestjs/testing';
import { NaudotojasService } from './naudotojas.service';

describe('NaudotojasService', () => {
  let service: NaudotojasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NaudotojasService],
    }).compile();

    service = module.get<NaudotojasService>(NaudotojasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
