import { 
  IsString, IsEmail, IsNotEmpty, MinLength, Matches, IsEnum, IsNumber 
} from 'class-validator';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

export class CreatePatientDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  age: number;

  @IsEmail()
  @Matches(/@aiub\.edu$/, { message: 'Email must be aiub.edu' })
  email: string;

  @MinLength(6)
  @Matches(/[A-Z]/, { message: 'Must contain uppercase' })
  password: string;

  @IsEnum(Gender)
  gender: string;

  @Matches(/^[0-9]+$/, { message: 'Only numbers allowed' })
  phoneNumber: string;
}