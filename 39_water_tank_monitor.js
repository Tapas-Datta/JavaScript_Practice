const prompt = require("prompt-sync")();
function water_tank(){
    var analysis_list = [];
    var count = 0 ;
    var count_1 = 0 ;
    var count_2  = 0 ;
    const days = Number(prompt("Enter how many days water level you want to monitoring"))
    for ( var x = 0 ; x < days ; x++){
        const level =Number(prompt("Enter the water level by days one by one: "))
        if ( 0 > level || level > 100){
            console.log("Level can not be more than 100 or less than 0 ");
            return 0 ;
        }
        if (level >= 0 && level < 21){
            count += 1;
            analysis_list.push("critical low")
        }
        else if (level >= 21 && level < 71){
            count_1 += 1;
            analysis_list.push("Normal")
        }
        else if (level >= 71 && level <= 100){
            count_2 += 1;
            analysis_list.push("high")
        }
        }
        var high = analysis_list[0];
        var low = analysis_list[0];
        for (var y = 0 ;y < analysis_list.length ; y++){
            if (analysis_list[y] > high){
                high = analysis_list[y]
            }
            if (analysis_list[y] < low){
                low = analysis_list[y];
            }
        }
        var average = Math.floor(count + count_1 + count_2) / 3 ;
        if (average <= 20 ){
            console.log("Water pump is on")
        }
        else{
            console.log("Water pump is off")    
        }
        console.log("Total critical count: ",count);
        console.log("Total normal count: ",count_1);
        console.log("Total high count",count_2);
        console.log("Total average is: ",average)
        console.log("Highest level is: ",high);
        console.low("Lowest level is: ",low);

    } 
    water_tank()

