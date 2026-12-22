
/*
====================================================
                05. ARROW FUNCTIONS
====================================================
*/

// Normal Function
function add(a, b) {
    return a + b;
}

// Arrow Function
const sum = (a, b) => {
    return a + b;
};

// Short Arrow Function (Implicit Return)
const multiply = (a, b) => a * b;

// Single Parameter
const square = num => num * num;

// No Parameters
const greet = () => "Hello!";

// Returning an Object
const createUser = name => ({
    username: name
});

console.log(sum(10, 20));
console.log(multiply(5, 4));
console.log(square(6));
console.log(greet());
console.log(createUser("Sushant"));

// Arrow functions do not have their own this.
