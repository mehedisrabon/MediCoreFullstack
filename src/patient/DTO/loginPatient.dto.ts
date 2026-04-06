import { IsEmail, MinLength, Matches } from 'class-validator';

export class LoginPatientDto {
  @IsEmail()
  @Matches(/@aiub\.edu$/, { message: 'Email must be aiub.edu' })
  email: string;

  @MinLength(6)
  password: string;
}