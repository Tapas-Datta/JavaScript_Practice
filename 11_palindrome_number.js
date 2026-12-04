const prompt = require("prompt-sync")();

function num_1(number){
    var x ;
    var original = number;
    while (number > 0) {
        var result = number % 10 
        palidrome = number * 10 + result
        number = Math.floor(number / 10);
        if(original = number){
            console.log("That is palidrome")
        }
        else{
            console.log("that number is not paloidrome")
        }
    }
}
const number_3 =Number(prompt("Enter the number: "));
final = num_1(number_3);
