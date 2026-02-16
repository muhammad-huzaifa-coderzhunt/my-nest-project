import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EventModule } from '../event/event.module';
import { ReportsController } from './sponser.controller'; 
import { Sponsors } from './entity/sponsor.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Sponsors]),
    EventModule,
  ],
  controllers: [ReportsController],
  providers: [],
})
export class SponsorModule {}
