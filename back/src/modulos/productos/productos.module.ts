import { Module } from '@nestjs/common';
import { ProductosController } from './productos.controller.js';
import { DatabaseModule } from '../database/database.module.js';
import { ProdcutosService } from './productos.service.js';

@Module({
  controllers: [ProductosController],
  imports: [DatabaseModule],
  providers: [ProdcutosService],
})
export class ProductosModule {}
