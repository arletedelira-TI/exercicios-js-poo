// 7⃣ Polimorfismo com sobrescrita
// Crie uma classe Animal com um método fazerSom().
// Crie duas subclasses:
// ● Cachorro → imprime "Au au!"
// ● Gato → imprime "Miau!"
// Crie um array com objetos dos dois tipos e chame fazerSom() para cada um.


// [START_JS_SYSTEM]

console.log("=== EXERCÍCIO 7 ===");

class Animal7 {
    fazerSom() {
        console.log("Som genérico");
    }
}

class Cachorro7 extends Animal7 {
    fazerSom() {
        console.log("Au au!");
    }
}

class Gato7 extends Animal7 {
    fazerSom() {
        console.log("Miau!");
    }
}

const animais7 = [new Cachorro7(), new Gato7(), new Cachorro7()];
animais7.forEach(a => a.fazerSom());

// [END_JS_SYSTEM]