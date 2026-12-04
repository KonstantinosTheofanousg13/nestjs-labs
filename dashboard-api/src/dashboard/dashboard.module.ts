import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { ClientsModule } from '../clients/clients.module';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [ClientsModule],
  providers: [DashboardService],
  controllers: [DashboardController],
})
export class DashboardModule {}
