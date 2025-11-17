// src/app/models/producto.model.ts

export interface Producto {
    codigo: string;
    nombre: string;
    precio: number;
    cantidad: number;
}

export interface TicketData {
    items: Producto[];
    total: number;
    pago: number;
    vuelto: number;
    fecha: Date;
}