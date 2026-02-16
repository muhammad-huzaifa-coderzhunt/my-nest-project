
import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsDateString, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateEventDto {
  @ApiProperty({ example: 'Summer Music Festival 2026' })
  @IsString()
  @IsNotEmpty()
  eventName!: string;

  @ApiProperty({ example: 'A fantastic music festival with top artists' })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({ example: '2026-06-15T18:00:00.000Z' })
  @IsDateString()
  date!: string;

  @ApiProperty({ example: 500 })
  @IsNumber()
  totalCapacity!: number;

  @ApiProperty({
    example: [1, 3, 5],
    description: 'Array of sponsor IDs to link to this event',
  })
  @IsArray()
  @IsNumber({}, { each: true })
  sponsorIds!: number[];
}