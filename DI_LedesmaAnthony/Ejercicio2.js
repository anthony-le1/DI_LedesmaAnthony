const prompt = require("prompt-sync")();

let figura = prompt("Seleccione figura (cuadrado, rectangulo, triangulo, circulo): ");

if(figura === "cuadrado"){
    let lado = Number(prompt("Lado: "));
    console.log("Área:", lado * lado);

} else if(figura === "rectangulo"){
    let base = Number(prompt("Base: "));
    let altura = Number(prompt("Altura: "));
    console.log("Área:", base * altura);

} else if(figura === "triangulo"){
    let base = Number(prompt("Base: "));
    let altura = Number(prompt("Altura: "));
    console.log("Área:", (base * altura) / 2);

} else if(figura === "circulo"){
    let radio = Number(prompt("Radio: "));
    console.log("Área:", Math.PI * radio * radio);
}
