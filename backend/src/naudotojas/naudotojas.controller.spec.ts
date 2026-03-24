import { Test, TestingModule } from '@nestjs/testing';
import { NaudotojasController } from './naudotojas.controller';
import { NaudotojasService } from './naudotojas.service';

describe('NaudotojasController', () => {
  let controller: NaudotojasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NaudotojasController],
      providers: [NaudotojasService],
    }).compile();

    controller = module.get<NaudotojasController>(NaudotojasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
