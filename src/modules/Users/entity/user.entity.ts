import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  
} from 'typeorm';
import { Ticket } from '../../../modules/ticket/entity/ticket.entity';

@Entity('users')
export class Users {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false, name: 'full_name' })
  fullName!: string;

  @Column({ select: false }) 
  password!: string;

  @Column({ unique: true })
  email!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @OneToMany(() => Ticket, (ticket) => ticket.user)
  tickets!: Ticket[];
 
}  