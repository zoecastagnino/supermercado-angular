import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CajaComponent } from './components/caja/caja.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, CajaComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {}

