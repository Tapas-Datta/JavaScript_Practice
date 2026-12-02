// var name = "Tapas Datta";
// var age = 20;
// var country = "Italy";
// console.log("My name is ",name);
// console.log("I am age of ",age);
// console.log("I live in ",country);


// var price = 100;
// var quantity = 5;
// var total = price * quantity ;
// console.log("Total price is:",total);

// var a =25 ;
// var b = 10;
// console.log("The sum is",a+b);
// console.log("Difference is",a - b);
// console.log("The product is", a*b)
// console.log("Division",Math.round(a / b))

// const prompt = require("prompt-sync")();
// const temper_1 = Number(prompt("Enter the 1st temp: "))
// const temper_2 =Number(prompt("Enter second temp: "))
// if ( temper_1> temper_2){
//     console.log("Today is hot");
// }
// else {
//     console.log("Today is cool");
// }

// const prompt = require("prompt-sync")();
// const number= Number(prompt("Enter the number: "))
// if (number %2  == 0){
//     console.log('that number is even',number)
// }
// else{
//     console.log('That number is odd: ',number)
// }

// const prompt = require("prompt-sync")();
// const user = Number(prompt("Enter the number:"))
// var x;
// if (user == 0){
//      x = "Zeros";
// }
// else if (user > 0){
//     x = "Positive";
// }
// else {
//     x = "Negative";
// }
// console.log(x)



// const prompt = require("prompt-sync")();
// var numbers = [];
// for ( var x = 0 ; x < 3 ; x++) {
//     const user = Number(prompt("Enter the number: "))
//     numbers.push(user);
// }
// console.log("All number are")
// console.log(numbers);


// const prompt = require("prompt-sync")() ;
// var number = []
// var x ;
// for (x  = 0 ; x < 5 ; x++){
//     const user = Number(prompt("Enter the number: "))
//     number.push(user);
// }
// for (x  = 0 ; x < 5 ; x++){
//     console.log(number[x]);
// }



// const prompt = require("prompt-sync") () ;
// var number  = []
// var x;
// var total = 0;
// for (x = 0 ; x < 5 ; x++){
//     const user = Number(prompt("Enter the number to serailly: "));
//     number.push(user)
// }
// console.log("All Details are")
// for (x = 0 ; x < 5 ; x++){ 
//      total += number[x];
// } 
// console.log("The Sum is: ",total)


// const prompt = require("prompt-sync")() ;
// var x;
// var num_list = [];
// for ( x = 0 ; x < 5 ; x++){
//     const user  = Number(prompt("Enter thee number: "));
//     num_list.push(user);
// }
// var highest = num_list [0];
// for ( x = 0 ; x < 5 ; x++) {
//     if (num_list[x] > highest){
//         highest = num_list[x];
//     }
// }
// var lowest = num_list [0];
// for ( x = 0 ; x < 5 ; x++){
//     if ( num_list[x] < lowest){
//         lowest = num_list[x];
//     }
// }
// console.log("The lowest number is:", lowest);
// console.log("The highest number is:", highest);



// const prompt = require("prompt-sync")() ;
// var x ;
// var num_2  = [];
// var count = 0;
// for (x  = 0 ; x < 5 ; x++ ){
//     const user = Number(prompt("Enter the number: "));
//     num_2.push(user);
// }
// for (x = 0 ; x < 5 ; x++) {
//     if ( num_2[x] % 2 == 0){
//         count += 1 ;
//     }
// }
// var count_1 = 0;
// for (x = 0 ; x < 5; x++){
//     if (num_2[x] % 2 != 0){
//         count_1 += 1;
//     }
// }
// console.log("Total even number is: ",count);
// console.log("Total odd number is: ",count_1);


const prompt = require("prompt-sync")() ;
var x ;
var num_3 = [];
for (x = 0 ; x < 5 ; x++){
    const user = Number(prompt("Enter the numebr serially: "));
    num_3.push(user) ;
}
var count_poitive = 0 ;
for ( x = 0 ;  x < 5 ; x++){
    if (num_3[x] > 0){
        count_poitive += 1;
        console.log(num_3[x])
    }

}
console.log ("All number are",num_3);

console.log("Positive number is: ",count_poitive);