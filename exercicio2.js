// 2⃣ Adicionando métodos
// Na classe Pessoa, adicione um método apresentar() que retorne:
// "Olá, meu nome é [nome] e tenho [idade] anos."


// [START_JS_SYSTEM]

console.log("=== EXERCÍCIO 2 ===");

class PessoaY {
    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}

const p = new PessoaY("Marcos", 22);
console.log(p.apresentar());

// [END_JS_SYSTEM]