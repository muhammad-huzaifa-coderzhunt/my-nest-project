import { Controller, Patch, Param, Body, HttpException, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TicketService } from './ticket.service';
import { ReserveTicketDto } from './dto/ticket.dto';

@ApiTags('Tickets')
@Controller('tickets')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Patch(':id/reserve')
  @ApiOperation({ summary: 'Reserve a ticket ' })
  @ApiResponse({ status: 200, description: 'Ticket reserved' })
  @ApiResponse({ status: 400, description: 'Cannot reserve' })
  async reserveTicket(
    @Param('id') id: string,
    @Body() dto: ReserveTicketDto,
  ) {
    try {
      const result = await this.ticketService.reserveTicket(+id, dto.userId);
      return { success: true, data: result };
    } catch (error) {
      throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
    }
  }
}