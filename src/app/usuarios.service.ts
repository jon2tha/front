import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Usuario {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: { lat: string; lng: string };
  };
  phone: string;
  website: string;
  company: { name: string; catchPhrase: string; bs: string };
}

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private http = inject(HttpClient);
  private api = 'https://jsonplaceholder.typicode.com/users';

  
  mostrarPrimeros5() {
    this.http.get<Usuario[]>(this.api).subscribe({
      next: (usuarios) => {
        console.log('Primeros 5 usuarios:');
        console.table(
          usuarios.slice(0, 5).map(({ id, name, username, email, phone, website }) => ({
            id, name, username, email, phone, website,
          })),
        );
      },
      error: (e) => console.error('Error al consultar usuarios', e),
    });
  }

  
  mostrarUsuario(id: number) {
    this.http.get<Usuario>(`${this.api}/${id}`).subscribe({
      next: (usuario) =>
        console.log(`Usuario ${id}:`, JSON.stringify(usuario, null, 2)),
      error: () => console.error(`No se encontró el usuario con id ${id}`),
    });
  }
}