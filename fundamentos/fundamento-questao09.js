// Questão 9
let frase2 = "Quero tomar sorvete";
let soma = frase2.split(" ").reduce((acc,p)=>acc+p.length,0);
console.log("Soma dos tamanhos:", soma);
