import { Test, TestingModule } from '@nestjs/testing';
import { PranesimasController } from './pranesimas.controller';
import { PranesimasService } from './pranesimas.service';

describe('PranesimasController', () => {
  let controller: PranesimasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PranesimasController],
      providers: [PranesimasService],
    }).compile();

    controller = module.get<PranesimasController>(PranesimasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
