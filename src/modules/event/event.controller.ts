import { Controller, Get, Post, Body, Query, HttpStatus, HttpException, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { EventService } from './event.service';
import { EventSearchDto } from './dto/search-event.dto';
import { CreateEventDto } from './dto/create-event.dto';

@ApiTags('Events')
@Controller('events')
export class EventController {
  private readonly logger = new Logger(EventController.name);

  constructor(private readonly eventService: EventService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new event' })
  @ApiResponse({ status: 201, description: 'Event created successfully.' })
  @ApiResponse({ status: 400, description: 'Validation failed or invalid sponsor IDs.' })
  async create(@Body() createEventDto: CreateEventDto) {
    try {
      return await this.eventService.create(createEventDto);
    } catch (error) {
      this.logger.error(`Event creation failed: ${error.message}`, error.stack);
      
      if (error instanceof HttpException) throw error;
      
      throw new HttpException(
        'An unexpected error occurred while creating the event.',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get()
  @ApiOperation({ summary: 'Get all events' })
  @ApiResponse({ status: 200, description: 'Return all events with sponsors.' })
  async findAll() {
    try {
      return await this.eventService.findAll();
    } catch (error) {
      this.logger.error(`Failed to fetch all events: ${error.message}`, error.stack);
      throw new HttpException(
        'Error retrieving event list.',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('search')
  @ApiOperation({ summary: 'Search events with filters' })
  @ApiResponse({ status: 200, description: 'Return filtered events.' })
  async searchEvents(@Query() query: EventSearchDto) {
    try {
      const results = await this.eventService.searchEvents(query);
      return {
        success: true,
        data: results,
      };
    } catch (error) {
      this.logger.error(`Search failed: ${error.message}`, error.stack);
      
      if (error instanceof HttpException) throw error;
      
      throw new HttpException(
        'An error occurred while processing your search request.',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
