
/*
====================================================
               06. DEFAULT PARAMETERS
====================================================
*/

// Default value is used when an argument is
// missing or explicitly undefined.

function greet(name = "Guest") {
    console.log(`Hello ${name}`);
}

greet("Sushant");
greet();

// Multiple Default Parameters
function calculate(a = 10, b = 20) {
    return a + b;
}

console.log(calculate());
console.log(calculate(5, 15));

// Explicit undefined uses default
console.log(calculate(undefined, 5));
