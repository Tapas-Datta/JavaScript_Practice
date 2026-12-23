const prompt = require("prompt-sync")();
function data_usage(){
    var data_list = [];
    var total_usage = 0;
    var highest_usage = 0;
    var days_above = 0;
    var package_data = 20;
    for(var x = 0; x < 7; x++){
    const usage = Number(prompt("Enter your daily data usage (GB): "));
        if(usage < 0){
            console.log("Invalid data usage");
            return;
        }
        data_list.push(usage);
        total_usage += usage;
        if(usage > highest_usage){
            highest_usage = usage;
        }
        if(usage > 2){
            days_above += 1;
        }
    }
    var average_usage = total_usage / 7;
    var remaining_data = package_data - total_usage;
    console.log("\n===== DATA USAGE REPORT =====");
    console.log("Daily Usage:");
    for(var x = 0; x < 7; x++){
        console.log("Day", x + 1, ":", data_list[x], "GB");
    }
    console.log("Total Usage:", total_usage.toFixed(2), "GB");
    console.log("Average Usage:", average_usage.toFixed(2), "GB");
    console.log("Highest Usage:", highest_usage, "GB");
    console.log("Days Above 2 GB:", days_above);
    if(remaining_data < 0){
        console.log("Remaining Data: 0 GB");
        console.log("Data Limit Exceeded!");
    }
    else{
        console.log("Remaining Data:", remaining_data.toFixed(2), "GB");
    }

}
data_usage();