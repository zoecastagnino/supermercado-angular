// src/app/components/ticket/ticket.component.ts

import { Component, Input } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { TicketData } from '../../models/producto.model'; 

@Component({
  selector: 'app-ticket',
  standalone: true,
  // Usamos CurrencyPipe, DatePipe y CommonModule
  imports: [CommonModule, CurrencyPipe, DatePipe], 
  templateUrl: './ticket.component.html', 
  styleUrls: ['./ticket.component.css']
})
export class TicketComponent {
  @Input() ticketData!: TicketData; 

  imprimirRecibo(): void {
    window.print();
  }
}