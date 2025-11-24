// 8⃣ Uso do super() no construtor
// Crie uma classe Veiculo com marca e ano.
// Crie uma classe Carro que herda de Veiculo e adiciona modelo.
// Use super() para chamar o construtor da classe mãe.


// [START_JS_SYSTEM]

console.log("=== EXERCÍCIO 8 ===");

class Veiculo8 {
    constructor(marca, ano) {
        this.marca = marca;
        this.ano = ano;
    }
}

class Carro8 extends Veiculo8 {
    constructor(marca, ano, modelo) {
        super(marca, ano);
        this.modelo = modelo;
    }
}

const carro8 = new Carro8("Toyota", 2020, "Corolla");
console.log(carro8);

// [END_JS_SYSTEM]