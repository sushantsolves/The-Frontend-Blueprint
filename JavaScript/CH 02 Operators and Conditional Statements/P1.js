//! Q: Get user input a number using prompt("Enter a number:"), Check if the number is a multiple of 5 or not.

let num = prompt("Enter number")

if(num%5 === 0){
    alert("Number is divisible by 5");
    console.log(num, "is divisible by 5");
}else{
    alert("Number is not divisible by 5.")
    console.log(num, "is not divisible by 5")
}






/*
NOTE:
alert("hello") --> give a msg on the web as a pop-up --> one time pop-up on web

prompt("Hello") --> this also comes as pop-up and give msg but it will also take a input. and we can store the entered value into a variable.
    ex- let msg = prompt("Enter message:-")
*/