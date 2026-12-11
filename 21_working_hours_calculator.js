const prompt = require ("prompt-sync")()
function tracker(start_hour,start_mint,end_hour ,end_mint){
    
    if ( start_hour < 0 || end_hour < 0){
        console.log("Hours can not be negative")

    }
    if ( start_mint < 0 || end_mint < 0){
        console.log("minutes can not be negative")

    }
   var hours_difference = end_hour - start_hour;
   var min_difeerence = end_mint - start_mint;

if (min_difeerence < 0){
    min_difeerence += 60;
    hours_difference -= 1;
}

if (hours_difference < 0){
    hours_difference += 24;
}
    console.log("Total hours",hours_difference,"minutes",min_difeerence);
}
const y_1 = Number(prompt("Enter the start hour here: "));
const z_1 = Number(prompt("Enter the  minutes here: "));
const y_2 = Number(prompt("Enter the end hour here: "));
const z_2 = Number(prompt("Enter the end  minutes here: "));
tracker(y_1,z_1,y_2,z_2)