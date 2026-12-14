
const prompt = require("prompt-sync")();
function duplicate_number(number){
    var number_list = [];
    var duplicate_list = [];
    for (var x = 0; x < 8; x++){
        const num = Number(prompt("Enter the number serially: "));
        number_list.push(num);

        for (var y = 0; y < x; y++){
            if (number_list[x] == number_list[y] && !duplicate_list.includes(number_list[x])){
                duplicate_list.push(number_list[x]);
            }
        }
    }
    console.log("Main list is:", number_list);
    if (duplicate_list.length == 0){
        console.log("No duplicates found");
    }
    else{
        console.log("Duplicate list is:", duplicate_list);
    }
    for (var x = 0; x < duplicate_list.length; x++){
    var count = 0;

    for (var y = 0; y < number_list.length; y++){
        if (duplicate_list[x] == number_list[y]){
            count++;
        }
    }

    console.log(duplicate_list[x], "appears", count, "times");
}
}
duplicate_number();
