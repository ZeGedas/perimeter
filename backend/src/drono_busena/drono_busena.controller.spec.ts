import { Test, TestingModule } from '@nestjs/testing';
import { DronoBusenaController } from './drono_busena.controller';
import { DronoBusenaService } from './drono_busena.service';

describe('DronoBusenaController', () => {
  let controller: DronoBusenaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DronoBusenaController],
      providers: [DronoBusenaService],
    }).compile();

    controller = module.get<DronoBusenaController>(DronoBusenaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
