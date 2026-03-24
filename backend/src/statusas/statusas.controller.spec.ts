import { Test, TestingModule } from '@nestjs/testing';
import { StatusasController } from './statusas.controller';
import { StatusasService } from './statusas.service';

describe('StatusasController', () => {
  let controller: StatusasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StatusasController],
      providers: [StatusasService],
    }).compile();

    controller = module.get<StatusasController>(StatusasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
