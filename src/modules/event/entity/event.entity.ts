import { PrimaryGeneratedColumn,Entity,Column,OneToMany,ManyToMany,JoinTable } from "typeorm";
import { Ticket } from "../../../modules/ticket/entity/ticket.entity";
import { Sponsors } from "../../../modules/sponsor/entity/sponsor.entity";


@Entity('events')
export class Event {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'event_name',
    type:'varchar'
   })
   eventName!: string;
  

  @Column({ name: 'description',
    type:'text'
   })
   description!: string;

   @Column({ type: 'timestamp' }) 
   date!: Date;
  

  @Column({
    name: 'total_capacity',
    type: 'int'
  })
  totalCapacity!:number;

  @Column({
    name : 'available_tickets',
    type: 'int'
  })
  availableTickets!:number;

  ticketCount?: number; 

  @OneToMany(() => Ticket, (ticket) => ticket.event)
  tickets!: Ticket[]

  @ManyToMany(() => Sponsors, (sponsor) => sponsor.events)
  @JoinTable({ name: 'event_sponsors' }) 
   sponsors!: Sponsors[];
};  


  