/**
 * 🖥️ CONSUMO DE API - Padrões Angular
 * 
 * Interceptors, auth, e boas práticas.
 */

import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';

// ============================================
// INTERCEPTOR PARA AUTH (adiciona token)
// ============================================

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
    intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
        const token = localStorage.getItem('access_token');

        if (token) {
            // Clona request e adiciona header
            const authReq = req.clone({
                headers: req.headers.set('Authorization', `Bearer ${token}`),
            });
            return next.handle(authReq);
        }

        return next.handle(req);
    }
}

/*
// Registrar no app.module.ts:
providers: [
  {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true,
  },
]
*/

// ============================================
// AUTH SERVICE
// ============================================

interface LoginResponse {
    access_token: string;
    user: { id: number; nome: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
    private isLoggedIn$ = new BehaviorSubject<boolean>(false);

    constructor(private http: HttpClient) {
        // Verifica token ao iniciar
        this.isLoggedIn$.next(this.hasToken());
    }

    login(email: string, senha: string): Observable<LoginResponse> {
        return this.http.post<LoginResponse>('/api/auth/login', { email, senha }).pipe(
            tap((res) => {
                localStorage.setItem('access_token', res.access_token);
                this.isLoggedIn$.next(true);
            }),
        );
    }

    logout(): void {
        localStorage.removeItem('access_token');
        this.isLoggedIn$.next(false);
    }

    isAuthenticated(): Observable<boolean> {
        return this.isLoggedIn$.asObservable();
    }

    private hasToken(): boolean {
        return !!localStorage.getItem('access_token');
    }
}

// ============================================
// GUARD DE ROTAS (proteger páginas)
// ============================================

@Injectable({ providedIn: 'root' })
export class AuthGuard {
    constructor(private authService: AuthService, private router: Router) { }

    canActivate(): boolean {
        if (this.authService.hasToken()) {
            return true;
        }
        this.router.navigate(['/login']);
        return false;
    }
}

/*
// Uso no router:
const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'login', component: LoginComponent },
];
*/

// ============================================
// FLUXO COMPLETO
// ============================================

/*
1. Usuário faz login
   → AuthService.login() chama POST /api/auth/login
   → Recebe { access_token, user }
   → Salva token no localStorage

2. Próximas requests
   → AuthInterceptor intercepta TODAS
   → Adiciona header Authorization: Bearer <token>
   → Servidor valida token e retorna dados

3. Usuário acessa rota protegida
   → AuthGuard verifica se tem token
   → Se não tem, redireciona para /login

4. Logout
   → Remove token do localStorage
   → Redireciona para /login
*/

// Imports necessários (referência)
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';

export { AuthInterceptor, AuthService, AuthGuard };
