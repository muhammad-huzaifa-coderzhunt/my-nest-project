import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { INestApplication } from '@nestjs/common';

export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('Event Ticketing & Reservation System')
    .setDescription('API documentation for managing events, sponsors, and ticket reservations.')
    .setVersion('1.0')
    .addTag('Events')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  
 
  SwaggerModule.setup('api/docs', app, document);
}
