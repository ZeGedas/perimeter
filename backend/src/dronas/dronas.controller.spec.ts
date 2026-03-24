import { Test, TestingModule } from '@nestjs/testing';
import { DronasController } from './dronas.controller';
import { DronasService } from './dronas.service';

describe('DronasController', () => {
  let controller: DronasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DronasController],
      providers: [DronasService],
    }).compile();

    controller = module.get<DronasController>(DronasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
