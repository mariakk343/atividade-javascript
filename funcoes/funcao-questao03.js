// Questão 3
function maiorMenor(lista){
    return {maior: Math.max(...lista), menor: Math.min(...lista)};
}
console.log(maiorMenor([5,9,1,3,7,0,12,8,15,2]));
