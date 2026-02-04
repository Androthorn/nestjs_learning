/**
 * 🧩 CLASSES em TypeScript
 * 
 * Orientação a Objetos: class, constructor, modificadores de acesso
 */

// ============================================
// CLASSE BÁSICA
// ============================================

class Usuario {
    // Propriedades
    nome: string;
    email: string;

    // Constructor
    constructor(nome: string, email: string) {
        this.nome = nome;
        this.email = email;
    }

    // Método
    saudar(): string {
        return `Olá, meu nome é ${this.nome}!`;
    }
}

const joao = new Usuario('João', 'joao@email.com');
console.log(joao.saudar()); // "Olá, meu nome é João!"

// ============================================
// FORMA ABREVIADA (Parameter Properties)
// ============================================

// O TypeScript permite declarar e inicializar no constructor!
class Produto {
    constructor(
        public nome: string,
        public preco: number,
        private estoque: number = 0,
    ) { }

    vender(quantidade: number): boolean {
        if (quantidade <= this.estoque) {
            this.estoque -= quantidade;
            return true;
        }
        return false;
    }

    getEstoque(): number {
        return this.estoque;
    }
}

// ============================================
// MODIFICADORES DE ACESSO
// ============================================

class ContaBancaria {
    // public - acessível de qualquer lugar (padrão)
    public titular: string;

    // private - só acessível dentro da classe
    private saldo: number;

    // protected - acessível na classe e subclasses
    protected agencia: string;

    // readonly - não pode ser alterado após inicialização
    readonly numeroConta: string;

    constructor(titular: string, saldoInicial: number) {
        this.titular = titular;
        this.saldo = saldoInicial;
        this.agencia = '0001';
        this.numeroConta = Math.random().toString().slice(2, 10);
    }

    // Métodos para acessar dados privados
    getSaldo(): number {
        return this.saldo;
    }

    depositar(valor: number): void {
        if (valor > 0) {
            this.saldo += valor;
        }
    }

    sacar(valor: number): boolean {
        if (valor > 0 && valor <= this.saldo) {
            this.saldo -= valor;
            return true;
        }
        return false;
    }
}

// ============================================
// GETTERS E SETTERS
// ============================================

class Pessoa {
    private _idade: number = 0;

    constructor(public nome: string) { }

    // Getter - acessa como propriedade
    get idade(): number {
        return this._idade;
    }

    // Setter - com validação
    set idade(valor: number) {
        if (valor >= 0 && valor <= 150) {
            this._idade = valor;
        } else {
            throw new Error('Idade inválida');
        }
    }

    get maiorDeIdade(): boolean {
        return this._idade >= 18;
    }
}

const pessoa = new Pessoa('Maria');
pessoa.idade = 25; // usa o setter
console.log(pessoa.idade); // usa o getter: 25
console.log(pessoa.maiorDeIdade); // true

// ============================================
// MÉTODOS E PROPRIEDADES ESTÁTICAS
// ============================================

class Matematica {
    static PI = 3.14159;

    static somar(a: number, b: number): number {
        return a + b;
    }

    static areaCirculo(raio: number): number {
        return Matematica.PI * raio ** 2;
    }
}

// Acesso sem instanciar
console.log(Matematica.PI); // 3.14159
console.log(Matematica.somar(2, 3)); // 5

// ============================================
// 💡 QUANDO NÃO USAR OO?
// ============================================

/*
 * ❌ Evite classes quando:
 *    - Só tem um método (use função pura)
 *    - Não tem estado (use módulo com funções)
 *    - É apenas um container de dados (use interface/type)
 *
 * ✅ Use classes quando:
 *    - Tem estado + comportamento relacionado
 *    - Precisa de herança
 *    - Quer encapsulamento (private/protected)
 *    - NestJS usa classes para DI
 */

// Em vez de classe sem estado:
class StringUtils {
    capitalizar(s: string): string {
        return s.charAt(0).toUpperCase() + s.slice(1);
    }
}

// Prefira função pura:
function capitalizar(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
}

export { Usuario, Produto, ContaBancaria, Pessoa, Matematica };
