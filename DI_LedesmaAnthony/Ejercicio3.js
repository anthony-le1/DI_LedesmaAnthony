const prompt = require("prompt-sync")();

let ingles = Number(prompt("Nota Inglés: "));
let matematica = Number(prompt("Nota Matemática: "));
let lengua = Number(prompt("Nota Lengua: "));

let promedio = (ingles + matematica + lengua) / 3;

console.log("Promedio:", promedio);

if(promedio >= 7){
    console.log("APRUEBA");
} else {
    console.log("REPRUEBA");
}
