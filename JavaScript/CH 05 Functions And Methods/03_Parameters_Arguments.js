
/*
====================================================
             03. PARAMETERS & ARGUMENTS
====================================================

Parameters = Variables in function definition.
Arguments  = Actual values passed during calling.
*/

function add(a, b) { // a and b are parameters
    return a + b;
}

console.log(add(10, 20)); // 10 and 20 are arguments

// Multiple Parameters
function introduce(name, age, city) {
    console.log(name, age, city);
}

introduce("Sushant", 20, "Patna");

// Extra Arguments
function display(a, b) {
    console.log(a, b);
}

display(10, 20, 30); // Extra argument ignored here.

// Missing Arguments
display(10); // b becomes undefined.
