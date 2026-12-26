const prompt = require("prompt-sync")();
function word_frequency(){
    var count = 0 ;
    const word = prompt("Enter your word please: ");
    var word_list = word.split(" ");
    for (var x = 0; x < word_list.length; x++){
        console.log(word_list[x]);
    }
}
word_frequency()