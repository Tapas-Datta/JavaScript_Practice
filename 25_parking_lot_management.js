
const prompt = require("prompt-sync")();
var parking = [null, null, null, null, null];
function parkVehicle(parking){
    var slot = Number(prompt("Enter slot number (1-5): "));
    if (!Number.isInteger(slot) || slot < 1 || slot > 5){
        console.log("Invalid slot number");
        return;
    }
    if (parking[slot - 1] != null){
        console.log("This slot is already occupied");
        return;
    }
    var vehicle = prompt("Enter vehicle registration number: ");
    vehicle = vehicle.trim().toUpperCase();
    if (vehicle == ""){
        console.log("Invalid registration number");
        return;
    }
    for (var i = 0; i < parking.length; i++){
        if (parking[i] == vehicle){
            console.log("This vehicle is already parked");
            return;
        }
    }
    parking[slot - 1] = vehicle;
    console.log("Vehicle parked successfully");
}

function removeVehicle(parking){
    var vehicle = prompt("Enter vehicle registration number: ");
    vehicle = vehicle.trim().toUpperCase();
    var found = false;
    for (var i = 0; i < parking.length; i++){
        if (parking[i] == vehicle){
            parking[i] = null;
            found = true;
            console.log("Vehicle removed successfully");
            break;
        }
    }
    if (found == false){
        console.log("Vehicle not found");
    }
}

function showStatus(parking){
    var available = 0;
    var occupied = 0;
    for (var i = 0; i < parking.length; i++){
        if (parking[i] == null){
            console.log("Slot", i + 1, ": Empty");
            available++;
        }
        else{
            console.log("Slot", i + 1, ":", parking[i]);
            occupied++;
        }
    }
    console.log("Available slots:", available);
    console.log("Occupied slots:", occupied);
}
while (true){
    console.log("\n===== PARKING MANAGEMENT =====");
    console.log("1. Park a Vehicle");
    console.log("2. Remove a Vehicle");
    console.log("3. Show Parking Status");
    console.log("4. Exit");
    var choice = Number(prompt("Choose an option: "));
    if (choice == 1){
        parkVehicle(parking);
    }
    else if (choice == 2){
        removeVehicle(parking);
    }
    else if (choice == 3){
        showStatus(parking);
    }
    else if (choice == 4){
        console.log("Thank you for using Parking Management System");
        break;
    }
    else{
        console.log("Invalid menu option");
    }
}
