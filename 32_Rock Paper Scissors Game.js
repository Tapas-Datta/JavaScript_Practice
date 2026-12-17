const prompt = require ("prompt-sync")()
function word(){
    var my_win = 0;
    var computer_win = 0 ;
    var draw = 0 ;
   const my_word = prompt("enter your word please: ");
   const options = ["rock", "paper", "scissors"];
   const computer_word = options[Math.floor(Math.random() * 3)];
   if (my_word != "rock" && my_word != "paper" && my_word != "scissors"){
    console.log("That is not valid");
    return;
    }
    if (my_word == "rock" && computer_word == "scissors"){
    my_win += 1;
}
else if (my_word == "paper" && computer_word == "rock"){
    my_win += 1;
}
else if (my_word == "scissors" && computer_word == "paper"){
    my_win += 1;
}
else if (my_word == computer_word){
    draw += 1;
}
else{
    computer_win += 1;
}
   
   console.log("My win: ",my_win);
   console.log("computer win: ",computer_win);
   console.log("Total draw is:",draw)

}
word()
