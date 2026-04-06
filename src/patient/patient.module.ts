import { Module } from '@nestjs/common';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from './patient.entity';
import { PatientProfile } from './patientProfile.entity';
import { Appointment } from './appointment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Patient, PatientProfile, Appointment])],
  controllers: [PatientController],
  providers: [PatientService],
  exports: [PatientService],
})
export class PatientModule {}