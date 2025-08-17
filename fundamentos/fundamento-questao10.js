// Questão 10
let nome = "Alan Mathison Turing".split(" ");
let ultimo = nome[nome.length-1];
let iniciais = nome.slice(0,nome.length-1).map(n=>n[0]+".");
console.log([...iniciais, ultimo].join(" "));
