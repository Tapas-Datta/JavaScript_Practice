const prompt =require("prompt-sync")();
function num(number){
    var count = 0 ;
    while (number > 0) {
        number = Math.floor(number / 10);
        count += 1;
    }
    console.log("Total Number is: ",count);
}
const num_1  =Number(prompt("Enter the number: "));
final = num(num_1);