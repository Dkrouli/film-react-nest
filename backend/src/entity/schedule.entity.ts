import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Film } from './film';

@Entity('schedules')
export class Schedule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  daytime: string;

  @Column()
  hall: number;

  @Column()
  rows: number;

  @Column()
  seats: number;

  @Column('double precision', { nullable: false, default: 0 })
  price: number;

  @Column('simple-array', { name: 'taken' })
  taken: string[] = [];

  @ManyToOne(() => Film, { nullable: true })
  @JoinColumn({ name: 'filmid' })
  film?: Film;
}
