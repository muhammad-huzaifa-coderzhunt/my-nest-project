import { DataSource } from "typeorm";
import 'dotenv'
import { config } from 'dotenv';
import { Ticket } from "../modules/ticket/entity/ticket.entity";
import { Sponsors } from "../modules/sponsor/entity/sponsor.entity";
import { Users } from "../modules/Users/entity/user.entity";
import { Event } from "../modules/event/entity/event.entity";
config();



export const AppDataSource = new DataSource({
  type: 'postgres',
  host:  process.env.POSTGRES_HOST || 'localhost',
  port:  parseInt(process.env.POSTGRES_PORT || '5432'),
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  database: process.env.POSTGRES_DB,
  entities: [
    Event,
    Users,
    Sponsors,
    Ticket,
  ],
  migrations: ['./src/database/migrations/*.ts'],
  synchronize: false
});