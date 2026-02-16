import 'dotenv/config'; 
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { setupSwagger } from './config/swagger.config'; 
import { AllExceptionsFilter } from './shared/enums/filters/exception.filter';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  setupSwagger(app);

  await app.listen(3000);
  console.log(`Application is running on: http://localhost:3000/api/docs`);
  app.useGlobalFilters(new AllExceptionsFilter());
}
bootstrap();
