// 9⃣ Polimorfismo prático (formas geométricas)
// Crie uma classe Forma com o método area().
// Crie duas subclasses:
// ● Quadrado (com atributo lado) → área = lado * lado
// ● Triangulo (com base e altura) → área = (base * altura) / 2
// Crie objetos das duas classes e mostre a área de cada uma.


// [START_JS_SYSTEM]

console.log("=== EXERCÍCIO 9 ===");

class Forma9 {
    area() {
        return 0;
    }
}

class Quadrado9 extends Forma9 {
    constructor(lado) {
        super();
        this.lado = lado;
    }

    area() {
        return this.lado * this.lado;
    }
}

class Triangulo9 extends Forma9 {
    constructor(base, altura) {
        super();
        this.base = base;
        this.altura = altura;
    }

    area() {
        return (this.base * this.altura) / 2;
    }
}

const quad9 = new Quadrado9(4);
const tri9 = new Triangulo9(5, 3);

console.log("Área do quadrado:", quad9.area());
console.log("Área do triângulo:", tri9.area());

// [END_JS_SYSTEM]