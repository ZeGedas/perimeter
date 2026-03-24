import { Test, TestingModule } from '@nestjs/testing';
import { TeritorijaController } from './teritorija.controller';
import { TeritorijaService } from './teritorija.service';

describe('TeritorijaController', () => {
  let controller: TeritorijaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TeritorijaController],
      providers: [TeritorijaService],
    }).compile();

    controller = module.get<TeritorijaController>(TeritorijaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
