import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsDateString } from 'class-validator';

export class EventSearchDto {
  @ApiPropertyOptional({ description: 'Start date for filtering events (YYYY-MM-DD)', example: '2024-01-01' })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiPropertyOptional({ description: 'End date for filtering events (YYYY-MM-DD)', example: '2024-12-31' })
  @IsOptional()
  @IsDateString()
  endDate?: string;

  @ApiPropertyOptional({ description: 'Filter by sponsor name', example: 'Tech Corp' })
  @IsOptional()
  @IsString()
  sponsorName?: string;
}
