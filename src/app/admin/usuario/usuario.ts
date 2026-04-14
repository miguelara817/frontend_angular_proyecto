import { Component, inject, OnInit } from '@angular/core';
import {UsuarioService} from '../../core/services/usuario';

@Component({
  selector: 'app-usuario',
  imports: [],
  templateUrl: './usuario.html',
  styleUrl: './usuario.scss',
})
export class Usuario implements OnInit{
  usuarioService = inject(UsuarioService);
  usuarios: any[] = [];

  ngOnInit(): void {
    this.funGetUsuarios();
  }

  funGetUsuarios()
  {
    this.usuarioService.funListar().subscribe(
      (response: any) => {
        this.usuarios = response;
      },
      (error: any) => {
        alert("Error al obtener usuarios");
      }
    );
  }

}
