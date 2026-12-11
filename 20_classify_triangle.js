
const prompt = require("prompt-sync")();

function number(x, y, z){

    if (x <= 0 || y <= 0 || z <= 0){
        console.log("Invalid triangle sides");
    }
    else if (x + y <= z || x + z <= y || y + z <= x){
        console.log("Triangle is not possible");
    }
    else if (x == y && x == z && y == z){
        console.log("That is Equilateral");
        var peri = x + y + z;
        console.log("Perimeter:", peri);
    }
    else if (x == y || x == z || y == z){
        console.log("That is Isosceles");
        var peri = x + y + z;
        console.log("Perimeter:", peri);
    }
    else {
        console.log("That is Scalene");
        var peri = x + y + z;
        console.log("Perimeter:", peri);
    }
}

const x_1 = Number(prompt("Enter the x here: "));
const y_1 = Number(prompt("Enter the y here: "));
const z_1 = Number(prompt("Enter the z here: "));

number(x_1, y_1, z_1);
