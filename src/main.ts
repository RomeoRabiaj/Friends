import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // CORS
  app.enableCors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    credentials: true,
  });

  // Swagger / OpenAPI documentation
  const config = new DocumentBuilder()
    .setTitle('Friends API')
    .setDescription(
      'The unified Operating System for Business & Community — integrating professional networking, marketplace, courses, and CRM.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('auth', 'Authentication endpoints')
    .addTag('users', 'User profiles and management')
    .addTag('connections', 'Professional networking & connections')
    .addTag('communities', 'Groups and community management')
    .addTag('marketplace', 'Services marketplace')
    .addTag('courses', 'Course platform')
    .addTag('crm', 'CRM and sales pipeline')
    .addTag('messaging', 'Real-time messaging')
    .addTag('notifications', 'In-app notifications')
    .addTag('events', 'Events and ticketing')
    .addTag('payments', 'Payments and subscriptions')
    .addTag('skills', 'Skills and endorsements')
    .addTag('ai', 'AI Copilot')
    .addTag('files', 'File uploads')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3000;
  await app.listen(port, '0.0.0.0');
  logger.log(`Application is running on http://0.0.0.0:${port}`);
  logger.log(
    `Swagger docs available at http://0.0.0.0:${port}/api/docs`,
  );
}

bootstrap();