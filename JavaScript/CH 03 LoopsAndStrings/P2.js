//! Q: Create a game where you start with any random game number. Ask the user to keep guessing the game number until the user enters the correct value.

let num = 25;
let guess = 0;
guess = prompt("Enter your guess: ")

while(guess != num){
    
    if(guess<num){
        guess = prompt("Increase the guess: ")
    }else if(guess > num){
        guess = prompt("Decrease the guess: ")
    }
}
alert("congrats, you got it")