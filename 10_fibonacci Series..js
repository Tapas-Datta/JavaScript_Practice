const prompt = require("prompt-sync")();
function num(number){
    var x ; 
    var sequence_list = []
    number_1 = 0;
    var number_2 = 1;
    for( x = 0 ; x < number ; x++){
        sequence_list.push(number_1);
        var next = number_1 + number_2;
        number_1 = number_2;
        number_2 = next;
    }
    return sequence_list
}
const number_3 =Number(prompt("Enter the number_0: "));
final = num(number_3);
console.log("sequence is",final);