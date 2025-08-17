import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // appenableCords();
  const config = new DocumentBuilder()
    .setTitle('API appstore')
    .setDescription('Esta api describe la plataforma de aplicaciones mobile')
    .setVersion('1.0.0')
    .addTag('app-store-api')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
