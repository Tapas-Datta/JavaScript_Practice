const prompt = require("prompt-sync")()
function rotation(){
    var num_list = []
    var rotate_list= []
    for(var x = 0 ; x < 8; x++ ){
        const num = Number(prompt("Enter the number serially: "))
        num_list.push(num);
    }
    var y = Number(prompt("Enter how many times you want to rotate: "))
    y = y % num_list.length;
        for ( var z = y ; z < num_list.length ; z++){
            rotate_list.push(num_list[z])
        }
        for ( var z = 0 ; z < y ; z++){
            rotate_list.push(num_list[z])
        }
    console.log("The list is: ",num_list)
    console.log('Rotate list is: ',rotate_list)
}

rotation()