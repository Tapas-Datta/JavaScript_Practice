const prompt = require("prompt-sync")()
function num(){
    const number_list = []
    for(var x = 0 ; x < 3 ; x++){
        var row = []
        for(var y = 0 ; y < 3 ; y++){
            const number = Number(prompt("Enter the number serially: "))
            row.push(number);
        }
        number_list.push(row);
    }
    console.log("Matrix:")

    for(var x = 0 ; x < 3 ; x++){
        console.log(number_list[x].join("  "))
    }
}
num()