// Questão 5
function verifica(n1,n2,n3){
    if([n1,n2,n3].every(n => n>=50 && n<=99)){
        console.log("Sucesso!");
    } else {
        console.log("Erro!");
    }
}
verifica(55,60,70);
verifica(20,80,90);
