const prompt = require("prompt-sync")();

function verificarPar(){
    let num = Number(prompt("Ingrese un número: "));
    if(num % 2 === 0){
        console.log("Es PAR");
    } else {
        console.log("Es IMPAR");
    }
}

verificarPar();
