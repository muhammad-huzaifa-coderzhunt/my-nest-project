import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TicketModule } from './modules/ticket/ticket.module';
import { EventModule } from './modules/event/event.module';
import { config } from './config/database.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/Users/user.module';
import { SponsorModule } from './modules/sponsor/sponser.module';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(config as any), 
    TicketModule,
    EventModule,
    UsersModule,
    SponsorModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
