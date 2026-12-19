const prompt = require("prompt-sync")();
console.log("Bangladesh vs Germany");
var Bangladesh_goal_list= [];
var Germany_goal_list = [];
var Brazil_goal_list = [];
const user_1= Number(prompt("Enter the bangladesh goal: "));
const user_2 = Number(prompt("Enter the germnay goal: "));
if ( user_1 == user_2){
    Bangladesh_goal_list.push(1);
    Germany_goal_list.push(1);
}
else if ( user_1 > user_2){
    Bangladesh_goal_list.push(3);
}
else{
    Germany_goal_list.push(3)
}
console.log("Bangladesh vs Brazil");
const user_3= Number(prompt("Enter the bangladesh goal: "));
const user_4 = Number(prompt("Enter the Brazil goal: "));
if ( user_3 == user_4){
    Bangladesh_goal_list.push(1);
    Brazil_goal_list.push(1);
}
else if ( user_3 > user_4){
    Bangladesh_goal_list.push(3);
}
else{
    Brazil_goal_list.push(3)
}
console.log("Germany vs Brazil");
const user_5= Number(prompt("Enter the Germany goal: "));
const user_6 = Number(prompt("Enter the Brazil goal: "));
if ( user_5 == user_6){
    Bangladesh_goal_list.push(1);
    Germany_goal_list.push(1);
}
else if ( user_5 > user_6){
    Germany_goal_list.push(3);
}
else{
    Brazil_goal_list.push(3)
}
var total_bd_goal = Bangladesh_goal_list.reduce((a, b) => a + b, 0);
var total_germany_goal = Germany_goal_list.reduce((a, b) => a + b, 0);
var total_brazil_goal = Brazil_goal_list.reduce((a, b) => a + b, 0);
var max_point = Math.max(total_bd_goal, total_germany_goal, total_brazil_goal);
console.log(max_point);
