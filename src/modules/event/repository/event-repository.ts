// src/modules/event/repository/event-repository.ts
import { Injectable } from '@nestjs/common';
import { Repository, DeepPartial } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Event } from '../entity/event.entity';

@Injectable()
export class EventRepository {
  constructor(
    @InjectRepository(Event)
    private readonly repository: Repository<Event>,
  ) {}

  create(entityLike: DeepPartial<Event>): Event {
    return this.repository.create(entityLike);
  }

  async save(event: Event): Promise<Event> {
    return await this.repository.save(event);
  }

  async findAll(): Promise<Event[]> {
    return await this.repository.find({
      relations: ['sponsors'],
      order: { date: 'DESC' },
    });
  }

  async searchEvents(filters: {
    startDate?: string;
    endDate?: string;
    sponsorName?: string;
  }) {
    const { startDate, endDate, sponsorName } = filters;

    const query = this.repository
      .createQueryBuilder('event')
      .leftJoinAndSelect('event.sponsors', 'sponsor');  

   
    if (startDate && endDate) {
      query.andWhere('event.date BETWEEN :startDate AND :endDate', {
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      });
    }
    if (sponsorName) {
      query.andWhere('sponsor.sponsorName ILIKE :sponsorName', {
        sponsorName: `%${sponsorName}%`,
      });
    }

  
    query.distinct(true);

    return await query.getMany();
  }
}