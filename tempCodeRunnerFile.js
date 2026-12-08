const prompt = require("prompt-sync")();
function x(day,month,year){
    if (day >= 1 && day <= 31){
        console.log("Day is valid")
    }
    else{
        console.log("Date is not valid")
    }
    if (month >= 1 && month <= 12 ){
        console.log('Month is valid')
    }
    else{
        console.log("Month is not valid")
    }
    if (year >= 1 && Number.isInteger(year)){
        console.log("Year is valid")
    }
    else{
        console.log("Year is invalid")
    }

}
const day_1  =Number(prompt("Enter the day: "));
const month_1 = Number(prompt("Enter the month here: "))
const year_1 = Number(prompt("Enter the year here: "))
final =x(day_1,month_1,year_1)
final ="All Are Valid"
console.log("Valid")