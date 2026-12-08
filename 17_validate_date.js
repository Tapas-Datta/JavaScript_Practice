const prompt = require("prompt-sync")();
function x(day,month,year){
    if (day >= 1 && day <= 31){
    }
    else{
        return false
    }
    if (month >= 1 && month <= 12 ){
    }
    else{
        return false
    }
    if (year >= 1 && Number.isInteger(year)){
    }
    else{
       return false
    }
return true

}
const day_1  =Number(prompt("Enter the day: "));
const month_1 = Number(prompt("Enter the month here: "))
const year_1 = Number(prompt("Enter the year here: "))
final =x(day_1,month_1,year_1)
if (final == true) {
    console.log("Valid")}
else{
    console.log("Not Valid")
}