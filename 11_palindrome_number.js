const prompt = require("prompt-sync")();

function num_1(number) {
    var x;
    var original = number;
    var palidrome = 0;

    while (number > 0) {
        var result = number % 10;
        palidrome = palidrome * 10 + result;
        number = Math.floor(number / 10);
    }

    if (original == palidrome) {
        console.log("That is palindrome");
    }
    else {
        console.log("That number is not palindrome");
    }
}

const number_3 = Number(prompt("Enter the number: "));
final = num_1(number_3);