import { Test, TestingModule } from '@nestjs/testing';
import { IvykisController } from './ivykis.controller';
import { IvykisService } from './ivykis.service';

describe('IvykisController', () => {
  let controller: IvykisController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IvykisController],
      providers: [IvykisService],
    }).compile();

    controller = module.get<IvykisController>(IvykisController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
