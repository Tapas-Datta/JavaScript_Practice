const prompt =require("prompt-sync")();
function elevator(current,destination){
    if (current > destination){
        console.log("Your going down");
    }
    else if (destination > current){
        console.log("You are going up");
    }
    else{
        console.log("You are already on this floor")
    }
}
const current_floor =Number(prompt("Enter your current floor number: "));
const destination_floor = Number(prompt("Enter the destination floor: "));
elevator(current_floor,destination_floor);