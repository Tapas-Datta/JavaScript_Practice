const prompt = require("prompt-sync")();
function axis(x,y){
    if (x > 0 && y > 0){
        console.log("Point is in Quadrant 1");
    }
    else if (x > 0 && y < 0){
        console.log("Point is in Quadrant 4 ");
    }
    else if (x < 0 && y < 0){
        console.log("Point is in Quadrant 3 ");
    }
    else if (x < 0 && y > 0){
        console.log("Point is in Quadrant 2 ");
    }
    else{
        console.log("point is in the origin")
    }
    var distance = Math.sqrt((x*x) + (y*y))
    console.log("Distance is",distance)
}
const x_1 = Number(prompt("Enter the x axis here: "))
const y_1 = Number(prompt("Enter the y axis  here: "))
axis(x_1,y_1)