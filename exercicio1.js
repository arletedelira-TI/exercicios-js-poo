// 1⃣ Criando uma classe simples
// Crie uma classe Pessoa com os atributos nome e idade.
// Depois, crie dois objetos dessa classe e mostre os valores no console.


// [START_JS_SYSTEM]

console.log("=== EXERCÍCIO 1 ===");

class PessoaX {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
}

const pessoa1 = new PessoaX("Ana", 25);
const pessoa2 = new PessoaX("Carlos", 30);

console.log(pessoa1);
console.log(pessoa2);

// [END_JS_SYSTEM]