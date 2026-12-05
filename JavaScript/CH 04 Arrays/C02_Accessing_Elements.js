
/*
====================================================
           02. ACCESSING ARRAY ELEMENTS
====================================================
*/

let numbers = [10, 20, 30, 40, 50];

// Access using index
console.log(numbers[0]);
console.log(numbers[2]);

// Last Element
console.log(numbers[numbers.length - 1]);

// at() Method
console.log(numbers.at(-1)); // 50
console.log(numbers.at(-2)); // 40

// Accessing using Loop
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// Accessing using for...of
for (let value of numbers) {
    console.log(value);
}

// Accessing using for...in
for (let index in numbers) {
    console.log(index, numbers[index]);
}
