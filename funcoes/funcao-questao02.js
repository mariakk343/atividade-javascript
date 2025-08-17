// Questão 2
function contaVogaisConsoantes(frase){
    let vogais="aeiouAEIOU";
    let v=0,c=0;
    for(let l of frase){
        if(/[a-zA-Z]/.test(l)){
            if(vogais.includes(l)) v++;
            else c++;
        }
    }
    return {vogais:v, consoantes:c};
}
console.log(contaVogaisConsoantes("Olá mundo"));
