/**
 * 🖥️ ANGULAR SERVICE - HttpClient
 * 
 * Services encapsulam lógica e chamadas HTTP.
 */

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';

// ============================================
// INTERFACES
// ============================================

interface User {
    id: number;
    nome: string;
    email: string;
}

interface ApiResponse<T> {
    data: T;
    message?: string;
}

// ============================================
// SERVICE COM HTTP
// ============================================

@Injectable({
    providedIn: 'root', // Disponível em toda aplicação
})
export class UserService {
    private apiUrl = 'http://localhost:3000/api/users';

    constructor(private http: HttpClient) { }

    // GET - Lista todos
    getAll(): Observable<User[]> {
        return this.http.get<User[]>(this.apiUrl);
    }

    // GET - Um por ID
    getById(id: number): Observable<User> {
        return this.http.get<User>(`${this.apiUrl}/${id}`);
    }

    // POST - Criar
    create(user: Omit<User, 'id'>): Observable<User> {
        return this.http.post<User>(this.apiUrl, user);
    }

    // PUT - Atualizar
    update(id: number, user: Partial<User>): Observable<User> {
        return this.http.put<User>(`${this.apiUrl}/${id}`, user);
    }

    // DELETE - Remover
    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    // ========================================
    // Exemplos avançados
    // ========================================

    // Com query params
    search(termo: string, page = 1): Observable<User[]> {
        const params = new HttpParams()
            .set('q', termo)
            .set('page', page.toString());

        return this.http.get<User[]>(this.apiUrl, { params });
    }

    // Com headers customizados
    createWithHeaders(user: Omit<User, 'id'>): Observable<User> {
        const headers = new HttpHeaders()
            .set('Content-Type', 'application/json')
            .set('X-Custom-Header', 'valor');

        return this.http.post<User>(this.apiUrl, user, { headers });
    }

    // Com tratamento de erro
    getAllSafe(): Observable<User[]> {
        return this.http.get<User[]>(this.apiUrl).pipe(
            tap((users) => console.log('Usuários carregados:', users.length)),
            catchError((error) => {
                console.error('Erro ao carregar usuários:', error);
                return throwError(() => new Error('Falha ao carregar dados'));
            }),
        );
    }
}

// ============================================
// USANDO NO COMPONENTE
// ============================================

/*
@Component({
  selector: 'app-user-list',
  template: `
    <div *ngIf="loading">Carregando...</div>
    <div *ngIf="error">{{ error }}</div>
    <ul *ngIf="!loading && !error">
      <li *ngFor="let user of users">{{ user.nome }}</li>
    </ul>
  `,
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = false;
  error = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loading = true;
    this.userService.getAll().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      },
    });
  }
}
*/

export { UserService };
