const prompt = require("prompt-sync")();
function num(number){
    devisior_list = []
    for(var x = 1 ; x < number ; x++){
        if (number % x == 0){
            devisior_list.push(x)
        }
    }
    var total = 0;
    for (var i = 0 ; i < devisior_list.length ;  i++){
        total += devisior_list[i] 
    }
    if ( total == number){
        console.log("That number is perfect")
    }
    else{
        console.log("That number is not  perfect")
    }
}
const num_1  =Number(prompt("Enter the number: "));
final = num(num_1);