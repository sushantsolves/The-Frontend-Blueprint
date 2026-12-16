
/*
====================================================
              01. FUNCTION BASICS
====================================================

- A function is a reusable block of code.
- It performs a specific task.
- Functions help avoid code repetition.
- Functions execute when they are called.
- The parameters of a function are also called local variables and they have a block scope, means they are defined only till the block of code ends.
*/

// Function Definition
function greet() {
    console.log("Hello JavaScript!");
}

// Function Calling
greet();
greet();

// Function with multiple statements
function welcome() {
    console.log("Welcome!");
    console.log("Start learning JavaScript.");
}

welcome();
