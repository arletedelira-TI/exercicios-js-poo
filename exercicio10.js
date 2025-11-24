// Mini sistema de transporte (desafio)
// Crie:
// ● Classe Transporte com atributo tipo e método mover().
// ● Classe Carro que herda de Transporte e sobrescreve mover() para mostrar "O carro está dirigindo.".
// ● Classe Avião que herda de Transporte e sobrescreve mover() para mostrar "O avião está voando.".
// Crie objetos dos dois tipos e teste o método mover().


// [START_JS_SYSTEM]

console.log("=== DESAFIO TRANSPORTE ===");

class TransporteD {
    constructor(tipo) {
        this.tipo = tipo;
    }

    mover() {
        console.log("Transporte se movendo...");
    }
}

class CarroD extends TransporteD {
    mover() {
        console.log("O carro está dirigindo.");
    }
}

class AviaoD extends TransporteD {
    mover() {
        console.log("O avião está voando.");
    }
}

const carroD = new CarroD("Carro");
const aviaoD = new AviaoD("Avião");

carroD.mover();
aviaoD.mover();

// [END_JS_SYSTEM]