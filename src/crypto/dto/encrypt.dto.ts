import { IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class EncryptDto {
  @ApiProperty({
    example: 'Hello RSA',
    description: 'Payload to encrypt (0-2000 characters)',
    maxLength: 2000,
  })
  @IsString()
  @MaxLength(2000)
  payload!: string;
}