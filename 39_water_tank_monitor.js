const prompt = require("prompt-sync")();
function water_tank(){
    var analysis_list = [];
    var count = 0;
    var count_1 = 0;
    var count_2 = 0;
    var total_level = 0;
    const days = Number(prompt("Enter how many days you want to monitor: "));

    if (isNaN(days) || days <= 0 || days % 1 != 0){
        console.log("Enter a valid number of days");
        return;
    }
    for (var x = 0; x < days; x++){
        const level = Number(prompt("Enter the water level by days one by one: "));

        if (isNaN(level) || level < 0 || level > 100){
            console.log("Level cannot be more than 100 or less than 0");
            return;
        }
        analysis_list.push(level);
        total_level += level;
        if (level >= 0 && level < 21){
            count += 1;
        }
        else if (level >= 21 && level < 71){
            count_1 += 1;
        }
        else if (level >= 71 && level <= 100){
            count_2 += 1;
        }
    }
    var high = analysis_list[0];
    var low = analysis_list[0];
    console.log("\n===== WATER TANK REPORT =====");
    console.log("\nWater Readings:");
    for (var y = 0; y < analysis_list.length; y++){
        console.log("Day", y + 1, ":", analysis_list[y] + "%");
        if (analysis_list[y] > high){
            high = analysis_list[y];
        }
        if (analysis_list[y] < low){
            low = analysis_list[y];
        }
        if (analysis_list[y] >= 0 && analysis_list[y] < 21){
            console.log("Critical Low");
        }
        else if (analysis_list[y] >= 21 && analysis_list[y] < 71){
            console.log("Normal");
        }
        else{
            console.log("High");
        }
    }
    var average = total_level / analysis_list.length;
    if (average < 20){
        console.log("\nWater Pump: ON");
    }
    else{
        console.log("\nWater Pump: OFF");
    }
    console.log("\nTotal Critical Low: ", count);
    console.log("Total Normal: ", count_1);
    console.log("Total High: ", count_2);

    console.log("Average Level: ", average.toFixed(2) + "%");
    console.log("Highest Level: ", high + "%");
    console.log("Lowest Level: ", low + "%");
}
water_tank();