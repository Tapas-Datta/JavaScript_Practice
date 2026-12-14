const prompt = require("prompt-sync")();
function habit_tracker(day){
    var complete_day = 0 ;
    var missed_day = 0 ;
    var current_streak = 0;
    var longest_streak = 0;
    for (var x = 0 ; x < 7 ; x++){
        const choice = prompt("Enter the habit one by one");
        if (choice != "yes" && choice !="no"){
            console.log("Choice is not valid");
            x--;
            continue;
        }
        day.push(choice);
        if (choice == "yes"){
            complete_day += 1;
            current_streak += 1;
             if (current_streak > longest_streak){
                longest_streak = current_streak;
            }
        }
        else if (choice == "no"){
            missed_day += 1;
            current_streak = 0;
        }
    }
    var completation_rate = (complete_day / 7 ) * 100;
    console.log("Complete day: ",complete_day);
    console.log("missed day: ",missed_day);
    console.log("cOMPLETATION RATE IS:",completation_rate);
    console.log("Longest streak:", longest_streak);
}
const choice_1 = [];
habit_tracker(choice_1);