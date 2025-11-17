// src/app/components/caja/caja.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { Producto, TicketData } from '../../models/producto.model'; 
import { TicketComponent } from '../ticket/ticket.component'; 

type ProductoInventario = Omit<Producto, 'cantidad'>;

// Interfaz para la venta guardada (usada para el historial)
interface VentaGuardada extends TicketData {
  id: number;
}

@Component({
  selector: 'app-caja',
  standalone: true,
  // Dependencias de Angular necesarias
  imports: [CommonModule, FormsModule, TicketComponent, CurrencyPipe, DatePipe], 
  templateUrl: './caja.component.html',
  styleUrls: ['./caja.component.css']
})
export class CajaComponent implements OnInit {

  // --- VARIABLES DE CONTROL DE SESIÓN Y VISTA ---
  estaLogueado: boolean = false; 
  usuarioInput: string = 'empleado'; 
  contrasenaInput: string = '123456'; 
  mostrarResumenVentas: boolean = false; 

  // --- VARIABLES DE HISTORIAL ---
  historialVentas: VentaGuardada[] = []; 
  totalVendido: number = 0; 
  
  // --- VARIABLES DE CAJA ---
  codigoInput: string = '';
  nombreInput: string = '';
  pago: number = 0;
  carrito: Producto[] = []; 
  total: number = 0;
  vuelto: number = 0;
  mensaje: string = 'Escanea o busca un producto.';
  productosDisponibles: ProductoInventario[] = []; 
  productosFiltrados: ProductoInventario[] = []; 
  mostrarTicket: boolean = false; 
  mostrarConfirmacionTicket: boolean = false; 
  mostrarFormularioNuevo: boolean = false; 
  datosTicket: TicketData | null = null; 
  nuevoNombre: string = '';
  nuevoPrecio: number = 0;

  // Stock inicial de productos
  private _initialProductos: ProductoInventario[] = [
    { codigo: '123', nombre: 'Leche Descremada 1L', precio: 550.00 },
    { codigo: '456', nombre: 'Pan', precio: 820.50 },
    { codigo: '789', nombre: 'Manzanas 1Kg', precio: 910.00 },
    { codigo: '101', nombre: 'Detergente Líquido 500ml', precio: 345.99 },
    { codigo: '202', nombre: 'Pasta Dental', precio: 450.00 },
    { codigo: '303', nombre: 'Cerveza Lata', precio: 600.00 },
  ];

  ngOnInit(): void {
    this.productosDisponibles = [...this._initialProductos];
  }

  // --- LÓGICA DE SESIÓN ---

  loginSimulado(): void {
    if (this.usuarioInput === 'empleado' && this.contrasenaInput === '123456') {
      this.estaLogueado = true;
      this.mensaje = '¡Bienvenido! Sesión iniciada.';
      this.cargarTotalVendido(); 
    } else {
      this.mensaje = 'Error de credenciales. Intenta de nuevo.';
    }
  }

  cerrarSesion(): void {
    this.estaLogueado = false;
    this.mensaje = 'Sesión cerrada. Inicia sesión para continuar.';
    this.mostrarResumenVentas = false;
    this.limpiarCarrito();
    this.historialVentas = []; // Opcional: limpiar historial al final del turno
  }

  // --- LÓGICA DE HISTORIAL DE VENTAS ---

  guardarVentaEnHistorial(ticket: TicketData): void {
    const nuevaVenta: VentaGuardada = {
      ...ticket,
      id: this.historialVentas.length + 1
    };
    this.historialVentas.push(nuevaVenta);
    this.cargarTotalVendido(); 
  }

  cargarTotalVendido(): void {
    this.totalVendido = this.historialVentas.reduce((sum, venta) => sum + venta.total, 0);
  }

  mostrarResumen(): void {
    this.mostrarResumenVentas = true;
  }

  ocultarResumen(): void {
    this.mostrarResumenVentas = false;
  }

  // --- LÓGICA DE CAJA Y FLUJOS ---

  confirmarTicket(generar: boolean): void {
    this.mostrarConfirmacionTicket = false;
    
    if (generar) {
      this.datosTicket = {
        items: this.carrito,
        total: this.total,
        pago: this.pago,
        vuelto: this.vuelto,
        fecha: new Date()
      };
      this.guardarVentaEnHistorial(this.datosTicket); 
      this.mostrarTicket = true;
    } else {
      this.nuevaVenta(); 
    }
  }

  private calcularTotal(): void {
    this.total = this.carrito.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
  }

  pagar(esEfectivo: boolean): void {
    if (this.total === 0) {
      this.mensaje = 'El carrito está vacío.';
      return;
    }
    if (esEfectivo) {
      if (this.pago < this.total) {
        this.mensaje = `Pago insuficiente. Faltan $${(this.total - this.pago).toFixed(2)}`;
        this.vuelto = 0;
        return;
      }
      this.vuelto = this.pago - this.total;
    } else {
      this.pago = this.total; 
      this.vuelto = 0;
    }
    this.mostrarConfirmacionTicket = true;
    this.mensaje = `Venta finalizada. Confirma el recibo.`;
  }
  
  // (Resto de funciones de gestión de inventario, filtrado y carrito se mantienen)
  generarCodigo(): string {
    let codigo = '';
    do {
      const num = Math.floor(10000 + Math.random() * 90000);
      codigo = num.toString();
    } while (this.productosDisponibles.some(p => p.codigo === codigo));
    return codigo;
  }

  abrirFormularioNuevo(): void {
    this.mostrarFormularioNuevo = true;
    this.nuevoNombre = '';
    this.nuevoPrecio = 0;
  }

  guardarNuevoProducto(): void {
    if (this.nuevoNombre && this.nuevoPrecio > 0) {
      const nuevoProducto: ProductoInventario = {
        codigo: this.generarCodigo(),
        nombre: this.nuevoNombre,
        precio: this.nuevoPrecio
      };

      this.productosDisponibles.push(nuevoProducto);
      this.mensaje = `Producto "${nuevoProducto.nombre}" agregado al inventario. Código: ${nuevoProducto.codigo}`;
      this.cerrarFormularioNuevo();
      this.filtrarProductos(); 
    } else {
      this.mensaje = 'Error: Nombre y Precio son requeridos.';
    }
  }
  
  cerrarFormularioNuevo(): void {
    this.mostrarFormularioNuevo = false;
  }

  filtrarProductos(): void {
    if (this.mostrarFormularioNuevo) return;
    
    const termino = this.nombreInput.trim().toLowerCase();
    if (termino.length >= 2) {
      this.productosFiltrados = this.productosDisponibles.filter(p =>
        p.nombre.toLowerCase().includes(termino) || p.codigo.includes(termino)
      );
    } else {
      this.productosFiltrados = [];
    }
  }

  private agregarProducto(productoBase: ProductoInventario): void {
    const productoExistente = this.carrito.find(p => p.codigo === productoBase.codigo);
    
    if (productoExistente) {
      productoExistente.cantidad++;
      this.mensaje = `${productoExistente.nombre} (x${productoExistente.cantidad}) actualizado.`;
    } else {
      this.carrito.push({ ...productoBase, cantidad: 1 }); 
      this.mensaje = `${productoBase.nombre} agregado al carrito.`;
    }
    this.calcularTotal();
  }

  agregarPorCodigo(): void {
    const codigo = this.codigoInput.trim();
    if (!codigo || this.mostrarTicket || this.mostrarConfirmacionTicket || this.mostrarFormularioNuevo) { return; }
    
    const productoBase = this.productosDisponibles.find(p => p.codigo === codigo);
    
    if (productoBase) {
      this.agregarProducto(productoBase);
    } else {
      this.mensaje = `Error: Producto con código ${codigo} no encontrado.`;
    }
    this.codigoInput = '';
  }

  seleccionarProducto(producto: ProductoInventario): void {
    if (this.mostrarTicket || this.mostrarConfirmacionTicket || this.mostrarFormularioNuevo) { return; }
    this.agregarProducto(producto);
    this.nombreInput = ''; 
    this.productosFiltrados = []; 
  }

  ajustarCantidad(producto: Producto): void {
    if (!producto.cantidad || producto.cantidad <= 0) {
      this.carrito = this.carrito.filter(p => p.codigo !== producto.codigo);
      this.mensaje = `Producto ${producto.nombre} removido.`;
    }
    this.calcularTotal();
  }
  
  removerProducto(index: number): void {
    if (this.mostrarTicket || this.mostrarConfirmacionTicket || this.mostrarFormularioNuevo) return;
    
    const producto = this.carrito[index];
    this.carrito.splice(index, 1);
    this.mensaje = `Producto ${producto.nombre} removido completamente.`;
    
    this.calcularTotal();
    this.vuelto = 0;
  }

  limpiarCarrito(): void {
    this.carrito = [];
    this.total = 0;
    this.pago = 0;
    this.vuelto = 0;
    this.codigoInput = '';
    this.nombreInput = '';
    this.productosFiltrados = [];
    this.mensaje = 'Carrito reiniciado. Listo para nueva venta.';
  }

  nuevaVenta(): void {
    this.limpiarCarrito();
    this.datosTicket = null;
    this.mostrarTicket = false;
    this.mensaje = 'Nueva venta iniciada.';
  }
}