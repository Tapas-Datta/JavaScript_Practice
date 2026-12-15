const prompt = require("prompt-sync")();
function attendance_tracker(){
    var count = 0 ;
    var count_1= 0 ;
    var attendance_list = []
    var streak = 0;
    var longest = 0;
    for(var x = 0 ; x < 7 ; x++){
        const day = prompt("Enter your  days one by one: ")
            if(day != "present" && day != "absent"){
                console.log("That is not valid")
                return 0 ;
            }
            attendance_list.push(day)
            if (day == "present"){
                count +=1;
            }
            else if(day == "absent"){
                count_1 += 1
            }
            if (day == "present"){
                streak += 1;
                if (streak > longest){
                    longest = streak
                }
            }
            else if(day == "absent"){
                 streak = 0;
                }
        }
        var average =  (count /(count + count_1) * 100)
        console.log("all day are:",attendance_list);
        console.log("Present day is:: ",count);
        console.log("absent day is:",count_1);
        console.log("average percentage is:",average);
        console.log("Longest Present Streak: ", longest);

    }
attendance_tracker()