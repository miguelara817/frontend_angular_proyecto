import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  urlBase = environment.urlBackendApi;
  http = inject(HttpClient);

  funListar()
  {
    return this.http.get(`${this.urlBase}/api/usuario`); 
  }

  funGuardar(datos: any)
  {
    return this.http.post(`${this.urlBase}/api/usuario`, datos);
  }

  funMostrar(id: string)
  {
    return this.http.get(`${this.urlBase}/api/usuario/${id}`);  
  }

  funModificar(id: string, datos: any)
  {
    return this.http.put(`${this.urlBase}/api/usuario/${id}`, datos);
  }
  funEliminar(id: string)
  {
    return this.http.delete(`${this.urlBase}/api/usuario/${id}`);
  }
}
