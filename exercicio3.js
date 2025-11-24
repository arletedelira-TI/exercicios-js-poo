// 3⃣ Classe com lógica interna
// Crie uma classe Calculadora com um método somar(a, b)
// e outro multiplicar(a, b).


// [START_JS_SYSTEM]

console.log("=== EXERCÍCIO 3 ===");

class Calculadora {
    somar(a, b) {
        return a + b;
    }

    multiplicar(a, b) {
        return a * b;
    }
}

const calc = new Calculadora();

console.log("Soma:", calc.somar(5, 3));
console.log("Multiplicação:", calc.multiplicar(4, 6));

// [END_JS_SYSTEM]