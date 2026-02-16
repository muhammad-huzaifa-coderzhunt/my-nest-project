import { Status } from '../../../shared/enums/status.enum';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn
} from 'typeorm';
import { Event } from '../../../modules/event/entity/event.entity';
import { Users } from '../../../modules/Users/entity/user.entity';
@Entity('ticket')
export class Ticket {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({  name: 'serial_number' })
  serialNumber!: string;


  @Column({ name: 'price', type:'int' })
  price!: number;

   @Column({  type: 'enum',
    enum: Status, 
    name: 'status' })
    status!: Status;

    @Column({ name: 'reserved_until', type:'timestamp'})
    reservedUntil!: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
 
  @ManyToOne(() => Event, (event) => event.tickets)
  @JoinColumn({ name: 'event_id' }) 
   event!: Event;

  @ManyToOne(() => Users, (user) => user.tickets)
  @JoinColumn({ name: 'user_id' })
  user!: Users;
};  