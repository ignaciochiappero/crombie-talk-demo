import { Module } from '@nestjs/common';
import { DatabaseModule } from './modulos/database/database.module.js';
import { ProductosModule } from './modulos/productos/productos.module.js';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

@Module({
  imports: [DatabaseModule, ProductosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
