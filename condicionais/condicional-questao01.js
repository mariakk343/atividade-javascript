// Questão 1
let x = 7, y = 10;
if(x%2!==0 || y%2!==0){
    console.log("O maior é:", x%2!==0 ? x : y);
} else {
    console.log("O maior é:", x>y ? x : y);
}
