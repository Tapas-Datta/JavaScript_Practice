const prompt = require("prompt-sync")();
var x;
var count = 0;
const word = prompt("Enter the word: ");

for (x = 0; x < word.length; x++) {
    if (word[x] != "a" && word[x] != "e" && word[x] != "i" && word[x] != "o" && word[x] != "u" && word[x] != " " && isNaN(Number(word[x]))) {
        count += 1;
    }
}

console.log("your sentence is: ", word);
console.log("Total consonants is: ", count);