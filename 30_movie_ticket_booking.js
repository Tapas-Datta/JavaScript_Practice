const prompt = require ("prompt-sync")();
function movie_ticket_booking_system(){
    const ticket_price = 12;
    const name = prompt("Enter the name: ");
    const movie_name = prompt("Enter the movie name: ");
    const quantity = Number(prompt("Enter how many ticket you want to book: "));
    if (quantity <= 0){
    console.log("Invalid ticket quantity");
    return;
}
    const age =Number(prompt("Enter your age: "))
    var discount ;
    if (age < 0){
        console.log("Age can not be negative");
        return 
    }
    if (age <= 12 ){
        discount = 0.5;
    }
    else if (age <= 17){
        discount = 0.25;
    }
    else if (age > 17 ){
        discount = 0
    }
    var final = (quantity * ticket_price) - ((quantity * ticket_price) * discount);
    console.log("name is:",name);
    console.log("Moive name: ",movie_name);
    console.log("Age: ",age);
    console.log("Ticket price is: ", final)
}
movie_ticket_booking_system()
