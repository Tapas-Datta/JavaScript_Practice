const  prompt = require("prompt-sync")()
var number_list = [];
var total = 0 ;
var total_1 = 0;
for (x = 0 ; x < 5 ; x++){
    const user = Number(prompt("Enter the number"))
    number_list.push(user);
}
for (x = 0 ; x < 5 ; x++){
    if (number_list[x] > 0){
    total += number_list[x];
}
}
for(x= 0 ; x < 5 ;  x++){
    if (number_list[x] < 0){
        total_1 += number_list[x]
    }
}

console.log("All p.total is:",total);
console.log("All n.total is:",(-(total_1)));