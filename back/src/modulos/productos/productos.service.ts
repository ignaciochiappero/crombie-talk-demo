import { Injectable } from '@nestjs/common';
import * as fs from 'fs/promises';
import * as path from 'path';
import { PrismaService } from '../database/prisma.service.js';

@Injectable()
export class ProdcutosService {
  private jsonPath = path.join(process.cwd(), 'data', 'productos.json');

  constructor(private prisma: PrismaService) {}

  private async guardarEnJSON(productos: any[]) {
    try {
      await fs.writeFile(
        this.jsonPath,
        JSON.stringify(productos, null, 2),
        'utf-8',
      );
    } catch (error) {
      console.error('Error al guardar en JSON:', error);
    }
  }

  async agregarProducto(data: { name: string; precio: number }) {
    const producto = await this.prisma.productos.create({ data });

    // Obtener todos los productos y guardar en JSON
    const todosLosProductos = await this.prisma.productos.findMany();
    await this.guardarEnJSON(todosLosProductos);

    return producto;
  }

  async traerProductos() {
    return this.prisma.productos.findMany();
  }
}
