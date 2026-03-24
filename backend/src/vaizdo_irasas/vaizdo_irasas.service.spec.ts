import { Test, TestingModule } from '@nestjs/testing';
import { VaizdoIrasasService } from './vaizdo_irasas.service';

describe('VaizdoIrasasService', () => {
  let service: VaizdoIrasasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VaizdoIrasasService],
    }).compile();

    service = module.get<VaizdoIrasasService>(VaizdoIrasasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
