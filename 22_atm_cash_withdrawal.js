const prompt = require("prompt-sync")();
function atm(balance, withdraw){
    if (withdraw <= 0 || withdraw > balance){
        console.log("Please, enter a valid amount");
        return;
    }
    if (withdraw % 10 != 0){
        console.log("Amount should be divisible by 10");
        return;
    }
    var remaning = 0;
    var left = 0;
    var last = 0;
    if (withdraw >= 50){
        remaning = Math.floor(withdraw / 50);
        var amount = withdraw % 50;
        left = Math.floor(amount / 20); 
        amount = amount % 20;
        last = Math.floor(amount / 10);
    }
    else if (withdraw >= 20){
        left = Math.floor(withdraw / 20);
        var amount = withdraw % 20;
        last = Math.floor(amount / 10); 
    }
    else if (withdraw >= 10){
        last = withdraw / 10; 
    }
    var left_balance = balance - withdraw; 
    console.log("50s:", remaning);
    console.log("20s:", left);
    console.log("10s:", last);
    console.log("Balance left is:", left_balance);
}
const y_1 = Number(prompt("Enter the balance here: "));
const z_1 = Number(prompt("Enter the withdraw here: "));
atm(y_1, z_1);
