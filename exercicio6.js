// 6⃣ Herança com método
// Adicione à classe Funcionario um método mostrarDados() que retorna nome e salário.
// Na classe Gerente, reaproveite o método da classe mãe usando super.mostrarDados() e adicione o departamento.// 

// [START_JS_SYSTEM]

console.log("=== EXERCÍCIO 6 ===");

class Funcionario6 {
    constructor(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }

    mostrarDados() {
        return `Nome: ${this.nome}, Salário: ${this.salario}`;
    }
}

class Gerente6 extends Funcionario6 {
    constructor(nome, salario, departamento) {
        super(nome, salario);
        this.departamento = departamento;
    }

    mostrarDados() {
        return `${super.mostrarDados()}, Departamento: ${this.departamento}`;
    }
}

const gerente6 = new Gerente6("João", 7000, "Financeiro");
console.log(gerente6.mostrarDados());

// [END_JS_SYSTEM]