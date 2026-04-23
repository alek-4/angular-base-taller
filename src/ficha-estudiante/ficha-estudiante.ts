import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ficha-estudiante',
  imports: [FormsModule, CommonModule],
  templateUrl: './ficha-estudiante.html',
  styleUrl: './ficha-estudiante.css',
})
export class FichaEstudiante {
  protected nombreUsuario = signal('');
  protected codigoEstudiantil = signal('');
  protected programaAcademico = signal('');
  protected semestre = 0;
  protected correo = signal('');
  protected colorFavorito ='';
  protected tieneBeca = signal(false);
  protected readonly title = signal('Taller Data Binding');
  protected readonly anio = signal(2026);
  protected readonly logoUrl = signal('assets/logo_unipaz.png');
  protected contador= signal(0);
  protected readonly estadoGuardado = signal('Sin guardar');
  
  
 

  correoValido(): boolean{
    return this.correo().endsWith('@unipaz.edu.co');
  }


  limpiar(): void{
    this.estadoGuardado.set('Sin guardar');
    this.nombreUsuario.set('');
    this.programaAcademico.set('');
    this.codigoEstudiantil.set('');
    this.semestre = 0;
    this.colorFavorito= '';
    this.correo.set('');
    this.tieneBeca.set(false);
  }

  guardar(): void{
    this.contador.update(v => v+1);
    this.estadoGuardado.set('Guardado');
    alert('tu formulario se aguardado con exito')
  }


  saludo(): string {
    return `Hola, ${this.nombreUsuario()} estudiante de ${this.programaAcademico()} — Unipaz ${this.anio()}`;
  }



}