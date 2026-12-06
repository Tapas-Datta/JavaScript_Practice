const prompt = require("prompt-sync")() ;
function num(number){
    var count = 0 ;
    var total_list= [] ;
    var total = 0 ;
    var original_number = number;
    while(number > 0){
         var digit = number % 10;
        total_list.push(digit);

        number = Math.floor(number / 10);
        count += 1 ;
    }
    for (var x = 0; x < total_list.length; x++){
    total += total_list[x] ** count;
}
    if (total ==  original_number){
        console.log("That number is armstrong")
    }
    else{
        console.log("That number is not armstrong")
    }
    console.log("Digit is;", count);
    console.log("Total list is: ",total_list);
}
const num_1  =Number(prompt("Enter the number: "));
final = num(num_1);