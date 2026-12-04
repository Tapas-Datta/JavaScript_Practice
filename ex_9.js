const prompt = require("prompt-sync")();
var x ;
function num(number){
var factorial = 1 ;
for(x = 1; x <= number ; x++ ){
    factorial *= x;
}
return factorial;
}
const number_3 =Number(prompt("Enter the number: "));
final = num(number_3);
console.log("Factorial is",final);
