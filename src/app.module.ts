import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientModule } from './patient/patient.module';
import { AuthModule } from './auth/auth.module';
import { Patient } from './patient/patient.entity';
import { PatientProfile } from './patient/patientProfile.entity';
import { Appointment } from './patient/appointment.entity';

@Module({
  imports: [
    PatientModule,
    AuthModule,
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'root',
      database: 'MediCore-Hospital-Management-System',
      entities: [Patient, PatientProfile, Appointment],
      synchronize: true,
    }),
  ],
})
export class AppModule {}