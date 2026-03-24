import { Test, TestingModule } from '@nestjs/testing';
import { SensoriusController } from './sensorius.controller';
import { SensoriusService } from './sensorius.service';

describe('SensoriusController', () => {
  let controller: SensoriusController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SensoriusController],
      providers: [SensoriusService],
    }).compile();

    controller = module.get<SensoriusController>(SensoriusController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
