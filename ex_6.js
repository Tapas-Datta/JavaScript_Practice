const prompt = require("prompt-sync")();
var count = 0;
function sentence(word ){
    for (x = 0; x < word.length; x++) {
    if ( word[x] == "a"){
        count += 1;
    }
    else if( word[x] == "e"){   
         count += 1;
    }
    else if ( word[x]== "i"){
        count +=1 ;

    }
    else if (word[x] == "o" ){
        count += 1;
    }
    else if (word[x] == "u"){
        count += 1;
    }
}
    return count;
}

var word_1 = prompt("Enter the word:");
x = sentence(word_1)
console.log("Total is: ",x);
