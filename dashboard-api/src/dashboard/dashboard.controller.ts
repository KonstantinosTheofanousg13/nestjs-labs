import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('quote/:delay')
  quote(@Param('delay') delay: string) {
    return this.dashboardService.quote(Number(delay));
  }

  @Get('flaky/:failTimes')
  flaky(@Param('failTimes', ParseIntPipe) failTimes: number) {
    return this.dashboardService.flaky(failTimes);
  }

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

  @Get('block/:ms')
  block(@Param('ms', ParseIntPipe) ms: number) {
    return this.dashboardService.block(ms);
  }

  @Get('sleep/:ms')
  sleep(@Param('ms', ParseIntPipe) ms: number) {
    return this.dashboardService.sleepFor(ms);
  }
}
