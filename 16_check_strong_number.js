const prompt = require("prompt-sync")();
function num(number){
    var total_original = 1;
    var final = 0;
    var total_list = [];
    var original = number ;
    while (number > 0){
        var reminder = number % 10 ;
        total_list.push(reminder)
       number = Math.floor(number / 10);
    }
    for (var x = 0; x < total_list.length ; x++){
        total_original = 1;
         for (var y = 1; y <= total_list[x]; y++){
            total_original *= y;
        }
        final += total_original;
    }
    if (final == original){
        console.log("this number is strong")
    }
    else{
        console.log("This number is not strong")
    }
}
const num_1  =Number(prompt("Enter the number: "));
num(num_1)