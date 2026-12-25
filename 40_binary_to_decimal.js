const prompt = require("prompt-sync")();
function binary_number(){
    var total = 0 ;
    const user =(prompt("Enter the binary numbery: "));
    for (var x = 0; x < user.length; x++){
    if (user[x] != "0" && user[x] != "1"){
        console.log("That is not a valid binary number");
        return;
    }
}
    for (var x = 0; x < user.length; x++){
        total = total * 2 + Number(user[x]);
    }
    console.log("Decimal Number:", total);
}
binary_number();