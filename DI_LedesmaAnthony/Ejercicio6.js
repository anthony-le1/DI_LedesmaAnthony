const prompt = require("prompt-sync")();

let figura2 = prompt("Figura (cuadrado, rectangulo, triangulo, circulo): ");

if(figura2 === "cuadrado"){
    let lado = Number(prompt("Lado: "));
    console.log("Área:", lado * lado);
    console.log("Perímetro:", lado * 4);

} else if(figura2 === "rectangulo"){
    let base = Number(prompt("Base: "));
    let altura = Number(prompt("Altura: "));
    console.log("Área:", base * altura);
    console.log("Perímetro:", 2 * (base + altura));

} else if(figura2 === "circulo"){
    let radio = Number(prompt("Radio: "));
    console.log("Área:", Math.PI * radio * radio);
    console.log("Perímetro:", 2 * Math.PI * radio);

} else if(figura2 === "triangulo"){
    let a = Number(prompt("Lado 1: "));
    let b = Number(prompt("Lado 2: "));
    let c = Number(prompt("Base: "));
    let altura = Number(prompt("Altura: "));

    console.log("Área:", (c * altura) / 2);
    console.log("Perímetro:", a + b + c);

    let hip = Math.sqrt(a*a + b*b);
    console.log("Hipotenusa:", hip);
}
