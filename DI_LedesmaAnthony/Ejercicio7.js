const prompt = require("prompt-sync")();

let n = Number(prompt("Ingrese un número: "));

for(let i = 1; i <= 12; i++){
    console.log(`${n} x ${i} = ${n*i}`);
}
