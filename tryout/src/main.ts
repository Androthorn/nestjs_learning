import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove campos não definidos no DTO
      forbidNonWhitelisted: true, // Lança erro se houver campos extras
      transform: true, // Transforma tipos automaticamente
    }),
  );

  // Enable CORS for frontend integration
  app.enableCors({
    origin: 'http://localhost:4200', // Angular default port
    credentials: true,
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`\n🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 API Endpoints:`);
  console.log(`   POST http://localhost:${port}/auth/register`);
  console.log(`   POST http://localhost:${port}/auth/login`);
  console.log(`   GET  http://localhost:${port}/users`);
  console.log(`   GET  http://localhost:${port}/tasks`);
  console.log(`\n💡 Check API_DOCUMENTATION.md for more details\n`);
}
bootstrap();
