import { Component, inject, OnInit } from '@angular/core';
import { Formulario } from './formulario/formulario';
import { UsuariosService } from './usuarios.service';

@Component({
  selector: 'app-root',
  imports: [Formulario],
  templateUrl: './app.html',
})
export class App implements OnInit {
  private usuarios = inject(UsuariosService);

  ngOnInit() {
    this.usuarios.mostrarPrimeros5();
    this.usuarios.mostrarUsuario(1);


    (window as any).verUsuario = (id: number) => this.usuarios.mostrarUsuario(id);
  }
}