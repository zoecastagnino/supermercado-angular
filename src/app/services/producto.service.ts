// src/app/services/producto.service.ts

import { Injectable } from '@angular/core';
// Importa Producto
import { Producto } from '../models/producto.model';

// Definimos el tipo de producto en el inventario como Producto PERO sin 'cantidad'
type ProductoInventario = Omit<Producto, 'cantidad'>; 

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  // Usamos el nuevo tipo ProductoInventario para el listado de productos
  private productos: ProductoInventario[] = [ 
    // ¡Asegúrate de que tus productos estén definidos sin 'cantidad'!
    { codigo: '001', nombre: 'Leche', precio: 150 }, // ESTO ERA EL ERROR
    { codigo: '002', nombre: 'Pan', precio: 100 },
    { codigo: '003', nombre: 'Huevos', precio: 200 },
    { codigo: '004', nombre: 'Queso', precio: 350 }
  ];

  getProductos(): ProductoInventario[] {
    return this.productos;
  }
}