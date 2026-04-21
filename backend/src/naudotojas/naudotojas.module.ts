import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NaudotojasController } from './naudotojas.controller';
import { Naudotojas } from './entities/naudotojas.entity';
import { NaudotojasService } from './naudotojas.service';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [TypeOrmModule.forFeature([Naudotojas]), forwardRef(() => AuthModule)],
  controllers: [NaudotojasController],
  providers: [NaudotojasService],
  exports: [NaudotojasService],
})
export class NaudotojasModule {}
