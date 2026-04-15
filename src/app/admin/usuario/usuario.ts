import { Component, inject, OnInit, signal } from '@angular/core';
import {UsuarioService} from '../../core/services/usuario';

interface UserInterface {
  id: string;
  nombre: string;
  correo: string;
  password?:string;
}

@Component({
  selector: 'app-usuario',
  imports: [],
  templateUrl: './usuario.html',
  styleUrl: './usuario.scss',
})
export class Usuario implements OnInit{
  usuarioService = inject(UsuarioService);
  // usuarios: any[] = [];
  usuarios = signal<UserInterface[]>([]);

  ngOnInit(): void {
    this.funGetUsuarios();
  }

  funGetUsuarios()
  {
    this.usuarioService.funListar().subscribe(
      (response: any) => {
        this.usuarios.set(response);
      },
      (error: any) => {
        alert("Error al obtener usuarios");
      }
    );
  }

}
