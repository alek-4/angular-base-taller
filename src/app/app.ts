import { Component, signal } from '@angular/core';

import { FichaEstudiante } from '../ficha-estudiante/ficha-estudiante';

@Component({
  selector: 'app-root',
  imports: [FichaEstudiante],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('Hello, angular-base');
}
