const prompt = require("promp sync")();
function number(x,y,z){
    if (x == y && x == z && y ==z ){
        console.log("That is Equilateral")

    }
    else if (x == y && x == z || y == z ){
        console.log("Isosceles")
    }
    else {
        console.log("Scalene")
    }
    var peri = x + y + z
}
const x_1 = Number(prompt("Enter the x here: "))
const y_1 = Number(prompt("Enter the y   here: "))
const z_1 = Number(prompt("Enter the z here: "))
number(x_1,y_1,z_1 )
