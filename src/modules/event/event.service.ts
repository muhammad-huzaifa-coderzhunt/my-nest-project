import { HttpException, HttpStatus, Injectable, Logger, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { EventRepository } from './repository/event-repository';
import { CreateEventDto } from './dto/create-event.dto';
import { Sponsors } from '../sponsor/entity/sponsor.entity';

@Injectable()
export class EventService {
  private readonly logger = new Logger(EventService.name);

  constructor(
    private readonly eventRepository: EventRepository,
    @InjectRepository(Sponsors)
    private readonly sponsorRepository: Repository<Sponsors>,
  ) {}

  async create(createEventDto: CreateEventDto) {
    const { eventName, description, date, totalCapacity, sponsorIds } = createEventDto;

    const parsedDate = new Date(date);
    if (isNaN(parsedDate.getTime())) {
      throw new BadRequestException(`Invalid date format: ${date}. Use YYYY-MM-DDTHH:mm:ss.sssZ`);
    }

   
    const sponsors = await this.sponsorRepository.findBy({
      id: In(sponsorIds),
    });

    if (sponsors.length !== sponsorIds.length) {
      throw new BadRequestException('One or more sponsor IDs are invalid');
    }


    const event = this.eventRepository.create({
      eventName,
      description,
      date: parsedDate,
      totalCapacity,
      availableTickets: totalCapacity, 
      sponsors,
    });

    return await this.eventRepository.save(event);
  }

 
  async findAll() {
    try {
      return await this.eventRepository.findAll();
    } catch (error) {
      this.logger.error('Error in findAll service', error.stack);
      throw new HttpException('Failed to fetch events', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

async getSponsorshipReports() {
    try {
      const stats = await this.sponsorRepository
        .createQueryBuilder('sponsor')
        .leftJoin('sponsor.events', 'event')
        .select([
          'sponsor.id AS "id"',
          'sponsor.sponsorName AS "sponsorName"',
          'sponsor.industryName AS "industryName"',
        ])
        .addSelect('COUNT(event.id)', 'totalEvents')
        .groupBy('sponsor.id')
        .getRawMany();

      return stats.map((stat) => ({
        id: Number(stat.id),
        sponsorName: stat.sponsorName,
        industryName: stat.industryName,
        totalEvents: Number(stat.totalEvents),
      }));
    } catch (error) {
      this.logger.error(`Report failed: ${error.message}`, error.stack);
      throw new HttpException('Error generating stats', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  async searchEvents(filters: {
    startDate?: string;
    endDate?: string;
    sponsorName?: string;
  }) {
    try {
      const events = await this.eventRepository.searchEvents(filters);

      return events.map((event) => ({
        id: event.id,
        eventName: event.eventName,
        description: event.description,
        date: event.date,
        sponsors: event.sponsors,
        availableTickets: event.availableTickets,  
      }));
    } catch (error) {
      this.logger.error('Failed to search events', error.stack);
      throw new HttpException(
        'Error searching events',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
