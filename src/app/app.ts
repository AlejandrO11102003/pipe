import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { MayusculasPipe } from './pipes/mayusculas-pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, MayusculasPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'proyecto-simple';

  // 3. Añade tu variable
  textoEjemplo: string = 'Este texto se debe mostrar en mayúsculas.';
}
