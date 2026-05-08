import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // PRIDĖK ŠITĄ
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { DronasModule } from './dronas/dronas.module';
import { VaizdoIrasasModule } from './vaizdo_irasas/vaizdo_irasas.module';
import { TeritorijaModule } from './teritorija/teritorija.module';
import { StatusasModule } from './statusas/statusas.module';
import { SensoriusModule } from './sensorius/sensorius.module';
import { RoleModule } from './role/role.module';
import { PranesimasModule } from './pranesimas/pranesimas.module';
import { NaudotojasModule } from './naudotojas/naudotojas.module';
import { IvykisModule } from './ivykis/ivykis.module';
import { DronoBusenaModule } from './drono_busena/drono_busena.module';
import { AuthModule } from './auth/auth.module';
import { EmailRecipientsModule } from './email/email-recipients.module';
import { NotificationModule } from './email/notification.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { WebotsModule } from './webots/webots.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'test_pvp1',
      autoLoadEntities: true,
      synchronize: true,
    }),
    
    DronasModule, 
    DronoBusenaModule, 
    IvykisModule, 
    NaudotojasModule, 
    PranesimasModule, 
    RoleModule, 
    SensoriusModule, 
    StatusasModule, 
    TeritorijaModule, 
    VaizdoIrasasModule, 
    AuthModule,
    EmailRecipientsModule,
    NotificationModule,
    DashboardModule,
    WebotsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}