const prompt = require("prompt-sync")();

var Bangladesh_point_list = [];
var Germany_point_list = [];
var Brazil_point_list = [];
var Bangladesh_scored = 0;
var Bangladesh_conceded = 0;
var Germany_scored = 0;
var Germany_conceded = 0;
var Brazil_scored = 0;
var Brazil_conceded = 0;
console.log("\nBangladesh vs Germany");
const user_1 = Number(prompt("Enter the Bangladesh goal: "));
const user_2 = Number(prompt("Enter the Germany goal: "));
Bangladesh_scored += user_1;
Bangladesh_conceded += user_2;
Germany_scored += user_2;
Germany_conceded += user_1;
if (user_1 == user_2){
    Bangladesh_point_list.push(1);
    Germany_point_list.push(1);
}
else if (user_1 > user_2){
    Bangladesh_point_list.push(3);
}
else{
    Germany_point_list.push(3);
}
console.log("\nBangladesh vs Brazil");
const user_3 = Number(prompt("Enter the Bangladesh goal: "));
const user_4 = Number(prompt("Enter the Brazil goal: "));
Bangladesh_scored += user_3;
Bangladesh_conceded += user_4;
Brazil_scored += user_4;
Brazil_conceded += user_3;
if (user_3 == user_4){
    Bangladesh_point_list.push(1);
    Brazil_point_list.push(1);
}
else if (user_3 > user_4){
    Bangladesh_point_list.push(3);
}
else{
    Brazil_point_list.push(3);
}

console.log("\nGermany vs Brazil");

const user_5 = Number(prompt("Enter the Germany goal: "));
const user_6 = Number(prompt("Enter the Brazil goal: "));
Germany_scored += user_5;
Germany_conceded += user_6;
Brazil_scored += user_6;
Brazil_conceded += user_5;
if (user_5 == user_6){
    Germany_point_list.push(1);
    Brazil_point_list.push(1);
}
else if (user_5 > user_6){
    Germany_point_list.push(3);
}
else{
    Brazil_point_list.push(3);
}
var total_bd_point = Bangladesh_point_list.reduce((a, b) => a + b, 0);
var total_germany_point = Germany_point_list.reduce((a, b) => a + b, 0);
var total_brazil_point = Brazil_point_list.reduce((a, b) => a + b, 0);
var max_point = Math.max(total_bd_point, total_germany_point, total_brazil_point);
console.log("\n===== FINAL TABLE =====");
console.log("\nBangladesh");
console.log("Points: ", total_bd_point);
console.log("Goals Scored: ", Bangladesh_scored);
console.log("Goals Conceded: ", Bangladesh_conceded);
console.log("\nGermany");
console.log("Points: ", total_germany_point);
console.log("Goals Scored: ", Germany_scored);
console.log("Goals Conceded: ", Germany_conceded);
console.log("\nBrazil");
console.log("Points: ", total_brazil_point);
console.log("Goals Scored: ", Brazil_scored);
console.log("Goals Conceded: ", Brazil_conceded);
console.log("\n===== LEAGUE WINNER =====");
if (total_bd_point == max_point){
    console.log("Bangladesh");
}

if (total_germany_point == max_point){
    console.log("Germany");
}

if (total_brazil_point == max_point){
    console.log("Brazil");
}