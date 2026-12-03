const prompt = require("prompt-sync")();
number_list = [];
for ( x = 0 ; x < 5 ; x++){
    const user  = Number(prompt("Enter the number is: "))
    number_list.push(user)
}
var max = number_list[0];
for ( x = 0 ; x < 5 ; x++){
    if ( number_list[x] > max){
        max = number_list[x]
    }
}
console.log("Max number is: ",max)
var second_max = number_list[0];
const prompt = require("prompt-sync")();
number_list = [];
for ( x = 0 ; x < 5 ; x++){
    const user  = Number(prompt("Enter the number is: "))
    number_list.push(user)
}
var max = number_list[0];
for ( x = 0 ; x < 5 ; x++){
    if ( number_list[x] > max){
        max = number_list[x]
    }
}
console.log("Max number is: ",max)
if (second_max == max) {
    second_max = number_list[1];
}
var second_max = number_list[0];
for ( x = 0 ; x < 5 ; x++){
    if (number_list[x] > second_max && number_list[x] < max){
        second_max = number_list[x]
    }
}
console.log("Second max is: ",second_max);






