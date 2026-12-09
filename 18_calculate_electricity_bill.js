const prompt = require("prompt-sync")()
function num(unit){
    var total ;
    if (unit <= 100){
        total = unit * 0.10
    }
    else if (unit > 100 && unit <= 200){
        total = (((unit - 100) * 0.15) + (unit * 0.10))
    }
    else if (unit >200 && unit <= 300){
        total = ((unit -200) * 0.20 +  100 * 0.15 + 100 * 0.10 )
    }
    else{
        total = ((unit -300) * 0.25 + 100 * 0.20 + 100 * 0.15 + 100 * 0.10)
    }
    console.log(total)

}

const num_1 =Number(prompt("Enter the number: "));
num(num_1)