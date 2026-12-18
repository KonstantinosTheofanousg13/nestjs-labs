import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('accounts')
export class Account {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  owner: string;

  @Column('decimal', { precision: 19, scale: 4 })
  balance: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
