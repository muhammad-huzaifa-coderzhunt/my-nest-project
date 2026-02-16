// src/events/event.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventService } from './event.service';
import { EventController } from './event.controller';
import { EventRepository } from './repository/event-repository';

import { Event } from './entity/event.entity'; 
import { Sponsors } from '../sponsor/entity/sponsor.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Event, Sponsors]), 
  ],
  controllers: [EventController],
  providers: [
    EventService, 
    EventRepository,
    
  ], 
  
  exports: [EventService, EventRepository], 
})
export class EventModule {}
