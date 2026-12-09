
/*
====================================================
                06. ARRAY ITERATION
====================================================
*/

let numbers = [10, 20, 30, 40];

// Traditional for loop
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// for...of
for (let num of numbers) {
    console.log(num);
}

// forEach()
numbers.forEach((num, index) => {
    console.log(index, num);
});

// forEach does not return a new array.

// keys()
for (let key of numbers.keys()) {
    console.log(key);
}

// values()
for (let value of numbers.values()) {
    console.log(value);
}

// entries()
for (let [index, value] of numbers.entries()) {
    console.log(index, value);
}
