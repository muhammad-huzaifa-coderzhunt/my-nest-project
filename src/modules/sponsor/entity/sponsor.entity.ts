import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToMany
} from 'typeorm';
import { Event } from '../../../modules/event/entity/event.entity';

@Entity('sponsors')
export class Sponsors {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({  name: 'sponsor_name' })
  sponsorName!: string;


  @Column({ name: 'industry_name' })
  industryName!: string;

   @Column({ name: 'website_name' })
   websiteName!: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;

  @ManyToMany(() => Event, (event) => event.sponsors)
  events!: Event[];
 
}  