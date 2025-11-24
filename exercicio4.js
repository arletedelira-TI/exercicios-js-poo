// 4⃣ Criando uma classe com lista interna
// Classe Turma: possui array alunos
// Métodos: adicionarAluno(nome), listarAlunos()


// [START_JS_SYSTEM]

console.log("=== EXERCÍCIO 4 ===");

class Turma {
    constructor() {
        this.alunos = [];
    }

    adicionarAluno(nome) {
        this.alunos.push(nome);
    }

    listarAlunos() {
        console.log("Alunos da turma:");
        this.alunos.forEach((aluno, index) => {
            console.log(`${index + 1}. ${aluno}`);
        });
    }
}

const turma = new Turma();
turma.adicionarAluno("Pedro");
turma.adicionarAluno("Julia");
turma.adicionarAluno("Mariana");

turma.listarAlunos();

// [END_JS_SYSTEM]