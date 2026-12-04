import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get(':id')
  get(@Param('id') id: string) {
    return this.dashboardService.getDashboard(id);
  }

  @Get(':id/sequential')
  sequential(@Param('id') id: string) {
    return this.dashboardService.sequential(id);
  }

  @Get(':id/parallel')
  parallel(@Param('id') id: string, @Query('fail') fail?: string) {
    return this.dashboardService.parallel(id, fail);
  }

  @Get(':id/partial')
  partial(@Param('id') id: string, @Query('fail') fail?: string) {
    return this.dashboardService.partial(id, fail);
  }

  @Get(':id/profile')
  profile(@Param('id') id: string, @Query('fail') fail?: string) {
    return this.dashboardService.profile(id, fail);
  }

  @Post(':id/refresh')
  refresh(@Param('id') id: string, @Query('fail') fail?: string) {
    return this.dashboardService.refresh(id, fail);
  }
}
