// Questão 4
let alunos=[["Aluno1",[10,50,100]],["Aluno2",[55,78,90]],["Aluno3",[70,70,70]],["Aluno4",[100,50,80]],["Aluno5",[30,40,50]]];
for(let [nome,notas] of alunos){
    let media=notas.reduce((a,b)=>a+b,0)/notas.length;
    let status = media>=70 ? "Aprovado":"Reprovado";
    console.log(`${nome}, média ${media}, ${status}`);
}
