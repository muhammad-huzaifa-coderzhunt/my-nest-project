import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
  MinLength,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    example: 'Muhammad Huzaifa',
    description: "User's full name.",
    required: false,
    minLength: 1,
    maxLength: 20,
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/\S/, { message: 'Please enter your full name.' })
  fullName!: string;


  @ApiProperty({
    example: 'john.doe@example.com',
    description: "User's email address.",
    required: false,
  })
  @IsEmail({}, { message: 'That doesn’t look like a valid email address' })
  @IsNotEmpty({ message: 'Please enter your email address.' })
  email!: string;

  @ApiProperty({
    example: 'Password@123',
    description: 'Plaintext password (to be hashed).',
    required: false,
    minLength: 8,
    maxLength: 20,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: 'Password must be at least 8 characters long.' })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    {
      message:
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.',
    },
  )
  password!: string;
}  