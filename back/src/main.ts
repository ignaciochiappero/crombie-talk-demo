import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // si lo dejamos solo tonces nos deja acceso total a cualquier url
  app.enableCors({
    // origin: 'http://localhost:5173', // El puerto de tu Vite
    // methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    // credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
