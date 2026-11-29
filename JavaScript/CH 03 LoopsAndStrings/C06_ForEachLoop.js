 // ============================================================
 // 6. FOREACH() METHOD
 // ============================================================

 // Definition:
 // forEach() is an array method that executes a callback
 // function once for each array element.
 //! -> It is also known as Higher order function/methods.
 //! -> Higher order Function -> functions which take any other function as a parameter or a return any other function.

 // Syntax:
 // array.forEach(function(value, index, array) {
 //     // Code
 // });

 // Example:

 let fruits = ["Apple", "Mango", "Banana"];

 fruits.forEach(function (fruit, index) {
     console.log(index, fruit);
 });

 // Output:
 // 0 Apple
 // 1 Mango
 // 2 Banana

 // Using an arrow function:

 fruits.forEach((fruit) => {
     console.log(fruit);
 });

 // NOTE:
 // forEach() does not return a new transformed array.
 // Use map() when you need to create a new array of transformed values.
 // break and continue cannot directly control the forEach loop.
