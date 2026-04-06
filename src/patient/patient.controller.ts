import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  Patch,
  UsePipes,
  ValidationPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import { PatientService } from './patient.service';
import { CreatePatientDto } from 'src/patient/DTO/createPatient.dto';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller('patient')
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  // ✅ PUBLIC ROUTE (Register Patient)
  @Post()
  @UsePipes(new ValidationPipe())
  create(@Body() body: CreatePatientDto) {
    return this.patientService.createPatient(body);
  }

  // ✅ PROTECTED ROUTES BELOW

  @UseGuards(AuthGuard)
  @Get()
  getAll() {
    return this.patientService.getAllPatients();
  }

  @UseGuards(AuthGuard)
  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.patientService.getPatientById(Number(id));
  }

  @UseGuards(AuthGuard)
  @Put(':id')
  update(@Param('id') id: string, @Body() body: CreatePatientDto) {
    return this.patientService.updatePatient(Number(id), body);
  }

  @UseGuards(AuthGuard)
  @Patch(':id')
  patch(@Param('id') id: string, @Body() body: any) {
    return this.patientService.patchPatient(Number(id), body);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.patientService.deletePatient(Number(id));
  }

  // 🔹 RELATION ROUTES

  @UseGuards(AuthGuard)
  @Post('with-profile')
  createWithProfile(
    @Body('patient') patient,
    @Body('profile') profile,
  ) {
    return this.patientService.createPatientWithProfile(patient, profile);
  }

  @UseGuards(AuthGuard)
  @Get(':id/profile')
  getProfile(@Param('id') id: string) {
    return this.patientService.getPatientWithProfile(Number(id));
  }

  @UseGuards(AuthGuard)
  @Post(':id/appointment')
  addAppointment(@Param('id') id: string, @Body() body) {
    return this.patientService.addAppointment(Number(id), body);
  }

  @UseGuards(AuthGuard)
  @Get(':id/appointments')
  getAppointments(@Param('id') id: string) {
    return this.patientService.getPatientWithAppointments(Number(id));
  }

  @UseGuards(AuthGuard)
  @Delete('appointment/:id')
  deleteAppointment(@Param('id') id: string) {
    return this.patientService.deleteAppointment(Number(id));
  }

  // ✅ Extra protected test route for JWT
  @UseGuards(AuthGuard)
  @Get('protected/me')
  getProtected(@Req() req) {
    return {
      message: 'Protected route accessed successfully',
      user: req.user,
    };
  }
}