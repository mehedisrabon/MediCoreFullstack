import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginPatientDto } from 'src/patient/DTO/loginPatient.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async signIn(@Body() signInDto: LoginPatientDto) {
    return this.authService.signIn(signInDto.email, signInDto.password);
  }
}