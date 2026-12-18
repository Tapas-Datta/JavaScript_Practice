const prompt =require("prompt-sync")()
    var passenger = 0 ;
    var total_boarded = 0;
    var total_exited = 0;
    var maximum_passengers = 0;
    for (var x = 0 ; x <5 ; x++ ){
        var  boarding = Number(prompt("Enter how many number waas boarded"))
        if (boarding < 0){
            console.log("Enter valid number");
            return   0 ;
        }
        else{
            passenger += boarding;
            total_boarded += boarding;
            console.log("Passenger is boardded now:\n",boarding,"Total is now:\n",passenger);
        }
        var leaving = Number(prompt("Enter how many passenge is just left: "))
        if (leaving < 0 ){
            console.log("leaving passenger can not be negative: ")
            return 0 ;
        }
        else if ( passenger < leaving){
            console.log("That is not possible: ")
            return 0 ;
        }
        else{
            total_exited += leaving;
            passenger -= leaving;
            console.log("Passenger is just leaving",leaving,"|| total passenger is now: ",passenger)

        }
        if(passenger > maximum_passengers){
         maximum_passengers = passenger;
        }
    }
        console.log("===== Final Report =====");
        console.log("Total Boarded: ",total_boarded);
        console.log("Total Exited: ",total_exited);
        console.log("Final Passengers: ",passenger);
        console.log("Maximum Passengers: ",maximum_passengers);


