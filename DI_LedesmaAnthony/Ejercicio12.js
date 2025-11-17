const prompt = require("prompt-sync")();

let estudiantes = ["Ana","Luis","Carlos","Maria","Jose"];
let buscar = prompt("Ingrese un nombre: ");

if(estudiantes.includes(buscar)){
    console.log("El estudiante está en la lista");
} else {
    console.log("No está en la lista");
}
