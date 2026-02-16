import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Ticket } from './entity/ticket.entity';
import { Users } from '../Users/entity/user.entity';
import { Status } from '../../shared/enums/status.enum';

@Injectable()
export class TicketService {
  constructor(
    @InjectRepository(Ticket)
    private ticketRepository: Repository<Ticket>,

    @InjectRepository(Users)
    private userRepository: Repository<Users>,

    private dataSource: DataSource, 
  ) {}

  async reserveTicket(ticketId: number, userId: number) {
  return this.dataSource.transaction(async (manager) => {
    
    const ticket = await manager
      .createQueryBuilder(Ticket, 'ticket')
      .setLock('pessimistic_write') 
      .where('ticket.id = :id', { id: ticketId })
      .getOne();

    
    if (!ticket) {
      throw new BadRequestException('Ticket not found');
    }

    
    const isExpired = ticket.reservedUntil && new Date() > ticket.reservedUntil;
    
    if (ticket.status !== Status.AVAILABLE && !isExpired) {  
      throw new BadRequestException('Ticket is already reserved or sold');
    }

    
    const user = await manager.findOne(Users, { where: { id: userId } });
    if (!user) {
      throw new BadRequestException('User not found');
    }

    
    ticket.status = Status.RESERVED;
    ticket.reservedUntil = new Date(Date.now() + 10 * 60 * 1000);
    ticket.user = user;

    await manager.save(ticket);

    return {
      message: 'Ticket reserved successfully for 10 minutes',
      ticketId: ticket.id,
      reservedUntil: ticket.reservedUntil,
    };
  });
}
}