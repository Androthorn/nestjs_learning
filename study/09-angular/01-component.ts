/**
 * 🖥️ ANGULAR COMPONENT - Básico
 * 
 * Componentes são a unidade básica de UI no Angular.
 */

import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

// ============================================
// COMPONENTE BÁSICO
// ============================================

@Component({
    selector: 'app-hello', // <app-hello></app-hello>
    template: `
    <div class="hello">
      <h1>Olá, {{ nome }}!</h1>
      <p>Contador: {{ contador }}</p>
      <button (click)="incrementar()">+1</button>
    </div>
  `,
    styles: [`
    .hello { padding: 20px; }
    button { padding: 10px 20px; }
  `],
})
export class HelloComponent implements OnInit {
    // Propriedades do componente
    nome = 'Mundo';
    contador = 0;

    // Ciclo de vida
    ngOnInit(): void {
        console.log('Componente inicializado!');
    }

    // Métodos
    incrementar(): void {
        this.contador++;
    }
}

// ============================================
// COMPONENTE COM INPUT/OUTPUT
// ============================================

@Component({
    selector: 'app-user-card',
    template: `
    <div class="card">
      <h2>{{ user.nome }}</h2>
      <p>{{ user.email }}</p>
      <button (click)="onSelect()">Selecionar</button>
    </div>
  `,
})
export class UserCardComponent {
    // Input: recebe dados do pai
    @Input() user!: { nome: string; email: string };

    // Output: emite eventos para o pai
    @Output() selected = new EventEmitter<string>();

    onSelect(): void {
        this.selected.emit(this.user.email);
    }
}

/*
// Uso no pai:
<app-user-card
  [user]="usuario"
  (selected)="handleSelect($event)"
></app-user-card>
*/

// ============================================
// DIRETIVAS ESTRUTURAIS
// ============================================

/*
// *ngIf - Condicional
<div *ngIf="isLogado">Bem-vindo!</div>
<div *ngIf="usuario; else semUsuario">{{ usuario.nome }}</div>
<ng-template #semUsuario>Faça login</ng-template>

// *ngFor - Loop
<ul>
  <li *ngFor="let item of items; let i = index">
    {{ i + 1 }}. {{ item.nome }}
  </li>
</ul>

// [ngClass] - Classes dinâmicas
<div [ngClass]="{ 'ativo': isAtivo, 'erro': temErro }">

// [ngStyle] - Estilos dinâmicos
<div [ngStyle]="{ 'color': isAtivo ? 'green' : 'red' }">
*/

// ============================================
// SEPARAÇÃO UI vs LÓGICA
// ============================================

/*
 * COMPONENTE (UI):
 *   - Template HTML
 *   - Estilos CSS
 *   - Binding de dados
 *   - Eventos de usuário
 *
 * SERVICE (Lógica):
 *   - Chamadas HTTP
 *   - Regras de negócio
 *   - Estado compartilhado
 *   - Transformação de dados
 *
 * Componente NUNCA deve fazer HTTP diretamente!
 * Sempre injeta um service.
 */

export { HelloComponent, UserCardComponent };
