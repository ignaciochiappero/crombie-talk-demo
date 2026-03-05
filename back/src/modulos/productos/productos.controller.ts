import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProdcutosService } from './productos.service.js';

@Controller('productos')
export class ProductosController {
  constructor(private productosService: ProdcutosService) {}

  @Post()
  async crearProducto(@Body() data: { name: string; precio: number }) {
    return this.productosService.agregarProducto(data);
  }

  @Get()
  async traerProductos() {
    return this.productosService.traerProductos();
  }
}
