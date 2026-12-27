import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class DecryptDto {
  @ApiProperty({ example: 'encrypted-key' })
  @IsString()
  data1!: string;

  @ApiProperty({ example: 'encrypted-data' })
  @IsString()
  data2!: string;
}