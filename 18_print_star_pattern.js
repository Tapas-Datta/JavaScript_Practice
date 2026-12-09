const prompt = require ("prompt-sync")();
function number(star){
    for(var x = 0 ; x < star ; x++){
        console.log("*");
    }
}
const num_2 =  prompt("Enter the number: ");
number(num_2)