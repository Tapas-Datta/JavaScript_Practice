const prompt = require("prompt-sync")();
function accuracy(){
    const original = "JavaScript is a powerful programming language";
    console.log("Original Sentence: ", original);
    const word = prompt("Enter that sentence: ");
    const times = Number(prompt("Enter how many minutes you took: "));
    if(times <= 0){
        console.log("Invalid time");
        return;
    }
    var correct_word = 0;
    var incorrect_word = 0;
    var total_word = original.length;
    if(word.length > total_word){
        total_word = word.length;
    }
    for(var x = 0; x < total_word; x++){

        if(original[x] == word[x]){
            correct_word += 1;
        }
        else{
            incorrect_word += 1;
        }
    }
    var typing_accuracy = (correct_word / total_word) * 100;

    var total_words = 0;

    for(var x = 0; x < word.length; x++){
        if(word[x] != " " && (x == 0 || word[x-1] == " ")){
            total_words += 1;
        }
    }
    var wpm = total_words / times;
    console.log("\n===== TYPING TEST REPORT =====");
    console.log("Correct Characters: ", correct_word);
    console.log("Incorrect Characters: ", incorrect_word);
    console.log("Typing Accuracy: ", typing_accuracy.toFixed(2) + "%");
    console.log("Typing Speed: ", wpm.toFixed(2), "WPM");
    if(typing_accuracy >= 90){
        console.log("Result: Excellent");
    }
    else if(typing_accuracy >= 70){
        console.log("Result: Good");
    }
    else{
        console.log("Result: Needs Improvement");
    }
}
accuracy();