import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('user_master')
export class UserEntity {
  @PrimaryGeneratedColumn('uuid', { name: 'user_id' })
  userId!: string;

  @Column({ name: 'first_name', length: 100 })
  firstName!: string;

  @Column({ name: 'last_name', length: 100 })
  lastName!: string;

  @Column({ name: 'password', length: 255 })
  password!: string;

  @Column({ name: 'mobile_no', length: 20 })
  @Index()
  mobileNo!: string;

  @Column({ name: 'email_id', length: 255, unique: true })
  @Index()
  emailId!: string;

  @CreateDateColumn({ name: 'creation_date', type: 'timestamp' })
  creationDate!: Date;

  @UpdateDateColumn({ name: 'modification_date', type: 'timestamp' })
  modificationDate!: Date;

  @Column({ name: 'is_active', default: true })
  isActive!: boolean;

  @Column({ name: 'is_email_verified', default: false })
  isEmailVerified!: boolean;

  @Column({ name: 'last_login', type: 'timestamp', nullable: true })
  lastLogin!: Date | null;
}

