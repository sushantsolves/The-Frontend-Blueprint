
/*
====================================================
                04. RETURN STATEMENT
====================================================
*/

// Return sends a value back to the caller.
// return also terminates function execution.

function square(num) {
    return num * num;
}

let result = square(5);

console.log(result);

// Return without value
function test() {
    return;
}

console.log(test()); // undefined

// Code after return is unreachable
function example() {
    return "Done";

    console.log("Never executes");
}

// Difference: console.log() displays a value;
// return provides a value to the caller.
