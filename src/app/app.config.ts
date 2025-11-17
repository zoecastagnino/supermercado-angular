// src/app/app.config.ts

import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
// **IMPORTACIÓN CORREGIDA** para Forms Reactivos (el más común)

import { routes } from './app.routes';
// Asumiendo que tu componente principal está en './app.ts' y se llama 'AppComponent'
// import { AppComponent } from './app'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // **PROVEEDOR CORREGIDO**
     
  ]
};