import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { PatientProfile } from './patientProfile.entity';
import { Appointment } from './appointment.entity';

@Entity('Patient')
export class Patient {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  age: number;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column()
  gender: string;

  @Column()
  phoneNumber: string;

  @OneToOne(() => PatientProfile, profile => profile.patient, { cascade: true })
  @JoinColumn()
  profile: PatientProfile;

  @OneToMany(() => Appointment, appointment => appointment.patient, { cascade: true })
  appointments: Appointment[];
}