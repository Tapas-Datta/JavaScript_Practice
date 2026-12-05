const prompt = require("prompt-sync")();

function num(num_1, num_2){
    num_1_list = [];
    num_2_list = [];
    for (var x = 1 ; x <= num_1 ; x++){
        if (num_1 % x == 0 ){
            num_1_list.push(x)
        }
    }
    for (var y =  1; y <= num_2; y++){
        if ( num_2 % y == 0){
            num_2_list.push(y)
        }
    }
     var gcd = 0;

    for (var i = 0; i < num_1_list.length; i++) {
        for (var j = 0; j < num_2_list.length; j++) {
            if (num_1_list[i] == num_2_list[j]) {
                if (num_1_list[i] > gcd) {
                    gcd = num_1_list[i];
                }
            }
        }
    }

    console.log("GCD:", gcd);
}
const num_1  =Number(prompt("Enter the number: "));
const num_2 =Number(prompt("Enter the number: "));
final = num(num_1,num_2);