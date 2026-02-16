import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EventService } from '../event/event.service';


@ApiTags('Reports')
@Controller('reports')
export class ReportsController {
  constructor(private readonly eventService: EventService) {}
  
  @Get('sponsorship')
  async getSponsorshipStats() {
    return await this.eventService.getSponsorshipReports();
  }
}

