// 5⃣ Herança simples
// Classe Funcionario → nome, salario
// Classe Gerente herda e adiciona: departamento


// [START_JS_SYSTEM]

console.log("=== EXERCÍCIO 5 ===");

class Funcionario {
    constructor(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }
}

class Gerente extends Funcionario {
    constructor(nome, salario, departamento) {
        super(nome, salario);
        this.departamento = departamento;
    }
}

const gerente = new Gerente("Fernanda", 8000, "TI");

console.log("Nome:", gerente.nome);
console.log("Salário:", gerente.salario);
console.log("Departamento:", gerente.departamento);

// [END_JS_SYSTEM]