import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Sponsors } from '../sponsor/entity/sponsor.entity'; 
import { EventRepository } from '../../modules/event/repository/event-repository';

@Injectable()
export class SponsorService {
  private readonly logger = new Logger(SponsorService.name);

  constructor(
    private readonly eventRepository: EventRepository,
  
    @InjectRepository(Sponsors)
    private readonly sponsorRepository: Repository<Sponsors>,
  ) {}

 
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
        .orderBy('"totalEvents"', 'DESC') 
        .getRawMany();

      return stats.map((stat) => ({
        id: Number(stat.id),
        sponsorName: stat.sponsorName,
        industryName: stat.industryName,
        totalEvents: Number(stat.totalEvents), 
      }));
    } catch (error) {
      this.logger.error(`Failed to generate sponsorship report: ${error.message}`, error.stack);
      throw new HttpException(
        'Error generating sponsorship statistics',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

 
}
