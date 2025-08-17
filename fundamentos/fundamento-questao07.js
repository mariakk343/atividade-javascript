// Questão 7
let frase = "Frase qualquer para poder testar o código";
let palavras = frase.split(" ");
let mod = palavras.map(p => p.length < 5 ? p.toUpperCase() : p.toLowerCase());
console.log(mod.join(" "));
