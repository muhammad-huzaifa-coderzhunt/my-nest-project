import { AppDataSource } from './data-source'; 
import { Event } from '../modules/event/entity/event.entity';
import { Sponsors } from '../modules/sponsor/entity/sponsor.entity';
import { Ticket } from '../modules/ticket/entity/ticket.entity'; 
import { Status } from '../shared/enums/status.enum';
import { faker } from '@faker-js/faker';

const runSeeder = async () => {
  await AppDataSource.initialize();
  const dataSource = AppDataSource;

  console.log(' Seeding sponsors...');
  const sponsors: Sponsors[] = [];
  for (let i = 0; i < 5; i++) {
    const sponsor = new Sponsors();
    sponsor.sponsorName = faker.company.name();
    sponsor.industryName = faker.commerce.department();
    sponsor.websiteName = faker.internet.url();
    sponsors.push(await dataSource.getRepository(Sponsors).save(sponsor));
  }

  console.log(' Seeding 10 events...');
  for (let i = 0; i < 10; i++) {
    const event = new Event();
    event.eventName = faker.commerce.productName() + ' 2026';
    event.description = faker.lorem.paragraph();
    event.date = faker.date.future();
    event.totalCapacity = 50;
    event.availableTickets = 50;

   
    event.sponsors = faker.helpers.arrayElements(sponsors, faker.number.int({ min: 2, max: 3 }));
    const savedEvent = await dataSource.getRepository(Event).save(event);

    console.log(` Generating 50 tickets for: ${event.eventName}`);
    for (let j = 0; j < 50; j++) {
      const ticket = new Ticket();
      ticket.serialNumber = faker.string.alphanumeric(10).toUpperCase();
      ticket.price = faker.number.int({ min: 20, max: 200 });
      ticket.status = Status.AVAILABLE; 
      ticket.reservedUntil = new Date();
      ticket.event = savedEvent; 
      await dataSource.getRepository(Ticket).save(ticket);
    }
  }
  
  console.log(' Seeding complete!');
  await AppDataSource.destroy();
};

runSeeder().catch(console.error);
