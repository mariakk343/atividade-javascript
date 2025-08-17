// Questão 1
let hoje = new Date();
let dias = ["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
console.log(`Hoje é: ${dias[hoje.getDay()]}.`);
console.log(`A hora atual é: ${hoje.getHours()}:${hoje.getMinutes()}:${hoje.getSeconds()}`);
