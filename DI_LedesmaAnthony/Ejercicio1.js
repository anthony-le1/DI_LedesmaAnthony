const prompt = require("prompt-sync")();

let a = Number(prompt("Ingrese el primer número: "));
let b = Number(prompt("Ingrese el segundo número: "));

console.log("Suma:", a + b);
console.log("Resta:", a - b);
console.log("Multiplicación:", a * b);
console.log("División:", a / b);
console.log("Módulo:", a % b);
console.log("Potencia:", a ** b);
