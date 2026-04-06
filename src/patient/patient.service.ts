import { Injectable, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import * as bcrypt from 'bcrypt'; // Imported bcrypt based on slide syntax

import { Patient } from './patient.entity';
import { CreatePatientDto } from 'src/patient/DTO/createPatient.dto';
import { PatientProfile } from './patientProfile.entity';
import { Appointment } from './appointment.entity';

@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(Patient)
    private patientRepository: Repository<Patient>,

    @InjectRepository(PatientProfile)
    private profileRepository: Repository<PatientProfile>,

    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
  ) {}

  getAllPatients() {
    return this.patientRepository.find();
  }

  async getPatientById(id: number) {
    const patient = await this.patientRepository.findOneBy({ id });
    if (!patient) {
      // Used HttpException from Lecture 6.0
      throw new HttpException('Patient not found', HttpStatus.NOT_FOUND); 
    }
    return patient;
  }

  async findByEmail(email: string) {
    const patient = await this.patientRepository.findOneBy({ email });
    if (!patient) {
      throw new HttpException('Email not found', HttpStatus.NOT_FOUND);
    }
    return patient;
  }

  async searchByName(name: string) {
    return this.patientRepository.find({
      where: { name: Like(`%${name}%`) },
    });
  }

  async filterByAge(age: number) {
    return this.patientRepository.find({ where: { age } });
  }

  async createPatient(data: CreatePatientDto) {
    // Bcrypt implementation from Lecture 5.0
    const salt = await bcrypt.genSalt();
    data.password = await bcrypt.hash(data.password, salt);

    const patient = this.patientRepository.create(data);
    return this.patientRepository.save(patient);
  }

  async updatePatient(id: number, data: CreatePatientDto) {
    await this.patientRepository.update(id, data);
    return this.getPatientById(id);
  }

  async patchPatient(id: number, data: Partial<CreatePatientDto>) {
    await this.patientRepository.update(id, data);
    return this.getPatientById(id);
  }

  async deletePatient(id: number) {
    const patient = await this.patientRepository.findOneBy({ id });
    if (!patient) {
      // Used standard exception from Lecture 6.0
      throw new NotFoundException('Patient does not exist to delete');
    }
    await this.patientRepository.delete(id);
    return { message: 'Deleted' };
  }

  // 🔹 RELATIONSHIPS

  async createPatientWithProfile(patientData: CreatePatientDto, profileData: any) {
    // Bcrypt implementation from Lecture 5.0
    const salt = await bcrypt.genSalt();
    patientData.password = await bcrypt.hash(patientData.password, salt);

    const patient = this.patientRepository.create(patientData);
    const profile: PatientProfile = this.profileRepository.create(profileData as PatientProfile);

    profile.patient = patient;

    await this.profileRepository.save(profile);
    return this.patientRepository.save(patient);
  }

  async getPatientWithProfile(id: number) {
    return this.patientRepository.findOne({
      where: { id },
      relations: ['profile'],
    });
  }

  async addAppointment(patientId: number, appointmentData: any) {
    const patient = await this.patientRepository.findOneBy({ id: patientId });
    if (!patient) {
      throw new HttpException('Patient not found', HttpStatus.NOT_FOUND);
    }

    const appointment: Appointment = this.appointmentRepository.create(appointmentData as Appointment);
    appointment.patient = patient;

    return this.appointmentRepository.save(appointment);
  }

  async getPatientWithAppointments(id: number) {
    return this.patientRepository.findOne({
      where: { id },
      relations: ['appointments'],
    });
  }

  async deleteAppointment(id: number) {
    await this.appointmentRepository.delete(id);
    return { message: 'Appointment deleted' };
  }
}