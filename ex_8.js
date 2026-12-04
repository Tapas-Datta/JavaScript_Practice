const prompt = require("prompt-sync")()
function num(number){
    var x ;
    var count = 0;
    for ( x = 1 ; x < number; x++){
        if (number % x == 0) {
            count += 1;
    }
}
if ( number == 2 ){
    console.log("That is  prime");
}
else{
    console.log("That is notprime: ");
}
}

const number_1 = Number(prompt("Enter the number: "))
num(number_1)

