// Questão 6
let numeros = [1,2,2,3,3,3,4,4,4,4,5];
let freq = {};
let max = 0, num = null;
for(let n of numeros){
    freq[n] = (freq[n] || 0)+1;
    if(freq[n] > max){ max = freq[n]; num = n; }
}
console.log("Mais frequente:", num);
