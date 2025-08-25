import { Component, signal } from '@angular/core';

import { ButtonModule } from 'primeng/button';
import { MedicineComponent } from "./medicines/medicine.component";

@Component({
  selector: 'app-root',
  imports: [ButtonModule, MedicineComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('konex-inventario-app-front');
}
