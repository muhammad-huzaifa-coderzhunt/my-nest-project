import { IsInt, IsNotEmpty } from 'class-validator';

export class ReserveTicketDto {
  @IsInt()
  @IsNotEmpty()
  userId!: number;
}