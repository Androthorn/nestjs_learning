/**
 * 🧩 HERANÇA em TypeScript
 * 
 * extends - herdar de outra classe
 * implements - implementar uma interface
 * abstract - classe/método abstrato
 */

// ============================================
// HERANÇA BÁSICA (extends)
// ============================================

class Animal {
    constructor(public nome: string) { }

    mover(distancia: number): void {
        console.log(`${this.nome} moveu ${distancia} metros`);
    }

    fazerSom(): void {
        console.log('Som genérico de animal');
    }
}

class Cachorro extends Animal {
    constructor(nome: string, public raca: string) {
        super(nome); // OBRIGATÓRIO chamar super() primeiro!
    }

    // Override - sobrescreve método da classe pai
    fazerSom(): void {
        console.log('Au au!');
    }

    // Método exclusivo da subclasse
    buscarBola(): void {
        console.log(`${this.nome} está buscando a bola!`);
    }
}

class Gato extends Animal {
    fazerSom(): void {
        console.log('Miau!');
    }
}

const rex = new Cachorro('Rex', 'Labrador');
rex.mover(10); // "Rex moveu 10 metros" (herdado)
rex.fazerSom(); // "Au au!" (sobrescrito)
rex.buscarBola(); // "Rex está buscando a bola!"

// ============================================
// CLASSE ABSTRATA (abstract)
// ============================================

// Não pode ser instanciada diretamente!
abstract class Forma {
    constructor(public cor: string) { }

    // Método abstrato - DEVE ser implementado nas subclasses
    abstract calcularArea(): number;

    // Método concreto - pode ser usado pelas subclasses
    descrever(): string {
        return `Forma ${this.cor} com área de ${this.calcularArea()}`;
    }
}

class Retangulo extends Forma {
    constructor(
        cor: string,
        public largura: number,
        public altura: number,
    ) {
        super(cor);
    }

    calcularArea(): number {
        return this.largura * this.altura;
    }
}

class Circulo extends Forma {
    constructor(
        cor: string,
        public raio: number,
    ) {
        super(cor);
    }

    calcularArea(): number {
        return Math.PI * this.raio ** 2;
    }
}

// const forma = new Forma('azul'); // ❌ Erro: Cannot instantiate abstract class
const ret = new Retangulo('vermelho', 10, 5);
console.log(ret.descrever()); // "Forma vermelho com área de 50"

// ============================================
// IMPLEMENTANDO INTERFACES (implements)
// ============================================

interface Voavel {
    voar(): void;
    altitudeMaxima: number;
}

interface Nadavel {
    nadar(): void;
    velocidadeNatacao: number;
}

// Classe pode implementar MÚLTIPLAS interfaces
class Pato extends Animal implements Voavel, Nadavel {
    altitudeMaxima = 100;
    velocidadeNatacao = 5;

    voar(): void {
        console.log(`${this.nome} está voando até ${this.altitudeMaxima}m`);
    }

    nadar(): void {
        console.log(`${this.nome} está nadando a ${this.velocidadeNatacao}km/h`);
    }

    fazerSom(): void {
        console.log('Quack!');
    }
}

const donald = new Pato('Donald');
donald.voar();
donald.nadar();
donald.fazerSom();

// ============================================
// POLIMORFISMO
// ============================================

// Tratar diferentes tipos de forma uniforme
function fazerBulhulho(animais: Animal[]): void {
    for (const animal of animais) {
        animal.fazerSom(); // Cada um faz seu próprio som!
    }
}

fazerBulhulho([
    new Cachorro('Rex', 'Labrador'),
    new Gato('Mimi'),
    new Pato('Donald'),
]);
// Au au!
// Miau!
// Quack!

// ============================================
// PROTECTED - Visível apenas em subclasses
// ============================================

class Veiculo {
    protected ligado: boolean = false;

    ligar(): void {
        this.ligado = true;
    }

    desligar(): void {
        this.ligado = false;
    }
}

class Carro extends Veiculo {
    acelerar(): void {
        if (this.ligado) {
            // ✅ Pode acessar 'ligado' (protected)
            console.log('Acelerando!');
        } else {
            console.log('Primeiro ligue o carro!');
        }
    }
}

const meuCarro = new Carro();
// meuCarro.ligado; // ❌ Erro: 'ligado' is protected
meuCarro.ligar();
meuCarro.acelerar(); // "Acelerando!"

// ============================================
// 💡 PERGUNTA DE OURO
// ============================================
// "Quando usar extends vs implements?"
// RESPOSTA:
//   - extends: herdar implementação (código) de outra classe
//   - implements: garantir que a classe tem certos métodos/props
//   - Pode combinar: class A extends B implements C, D

export { Animal, Cachorro, Forma, Retangulo, Pato };
