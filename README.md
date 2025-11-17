Este proyecto consiste en la personalización de un sistema de Punto de Venta (Caja) desarrollado en Angular. La modificación se centró en mejorar el flujo operativo, la seguridad simulada y la capacidad de registro interno.
Estructura y Estándares de Código
El proyecto está construido como un componente Angular Standalone, siguiendo las mejores prácticas:
| Archivo | Responsabilidad Principal |
| `caja.component.ts` | Controller (Lógica): Contiene la manipulación de datos, los cálculos, la lógica de sesión y las reglas de negocio (carrito, pago, inventario, historial). |
| `caja.component.html` | View (Estructura): Define la estructura de las tres vistas principales (Login, Caja, Historial) y utiliza bindings y directivas (`ngFor`, `ngIf`, `[(ngModel)]`) para interactuar con la lógica. |
| `caja.component.css` | Styling: Contiene todos los estilos, incluyendo el diseño de dos columnas de la caja y los estilos específicos del Login y el Resumen de Ventas. |
| `producto.model.ts` | Model (Datos): Define las interfaces TypeScript (`Producto`, `TicketData`) para garantizar la tipificación y la claridad en el manejo de datos. |

En resumen, el sistema final permite las siguientes capacidades y funcionalidades:
Inicio de Sesión Controlado: El sistema exige un Login simulado al inicio, garantizando que solo un operario autenticado pueda acceder y comenzar el turno de caja.
Gestión de Inventario y Productos: Permite la búsqueda rápida de productos por código o por nombre (búsqueda instantánea), y como personalización clave, el operario puede registrar nuevos productos en el inventario durante el turno.
Manejo Flexible del Carrito: Facilita la gestión activa del carrito, permitiendo al operario ajustar fácilmente la cantidad de productos o eliminarlos antes de finalizar la venta.
Procesamiento de Pago Completo: Maneja pagos en efectivo, calculando automáticamente el vuelto a entregar, y simula el pago exacto con tarjeta.
Registro de Transacciones: Cada venta exitosa resulta en la emisión de un ticket simulado y, crucialmente, la transacción queda registrada en el historial del turno.
Reporte de Cierre de Turno: Proporciona un módulo de Estadísticas que permite al operario visualizar el monto total vendido y el listado de transacciones acumuladas antes de finalizar su jornada.
