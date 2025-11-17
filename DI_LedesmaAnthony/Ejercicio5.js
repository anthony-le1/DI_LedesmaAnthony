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
}if(promedio === 10){
    console.log("Satisfactorio (Beca) – Aprueba");

} else if(promedio >= 8 && promedio <= 9){
    console.log("Muy buena – Aprueba");

} else if(promedio >= 7 && promedio < 8){
    console.log("Buena – Aprueba");

} else {
    console.log("Regular – Reprueba");
}
