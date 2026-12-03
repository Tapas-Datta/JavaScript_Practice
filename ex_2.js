const prompt = require("prompt-sync")();
var x;
var num_list = []
var count = 0;
for (x = 0 ; x < 5 ; x++){
    const user = Number(prompt("Enter the number: "))
    num_list.push(user)
}
console.log ("You are number list isL: ",num_list)
for (x = 0 ; x < 5 ; x++){
    if (num_list[x] < 0 ) {
       count += 1; 
    }
}
console.log("Total number less than 0 is: ",count);


