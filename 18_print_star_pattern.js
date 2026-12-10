const prompt = require("prompt-sync")();

function num(number){
    for (var x = 1; x <= number * 2 - 1; x++){
        var result = "";

        if (x <= number){
            for (var y = 1; y <= x; y++){
                result += "*";
            }
        }
        else{
            for (var y = 1; y <= number * 2 - x; y++){
                result += "*";
            }
        }

        console.log(result);
    }
}

const n = +prompt("Enter the number: ");
num(n);