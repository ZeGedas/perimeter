import { Test, TestingModule } from '@nestjs/testing';
import { VaizdoIrasasController } from './vaizdo_irasas.controller';
import { VaizdoIrasasService } from './vaizdo_irasas.service';

describe('VaizdoIrasasController', () => {
  let controller: VaizdoIrasasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VaizdoIrasasController],
      providers: [VaizdoIrasasService],
    }).compile();

    controller = module.get<VaizdoIrasasController>(VaizdoIrasasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
