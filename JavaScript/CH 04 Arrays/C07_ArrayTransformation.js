
/*
====================================================
             07. ARRAY TRANSFORMATION
====================================================
*/

let numbers = [1, 2, 3, 4, 5];

// map() - Returns transformed array
let doubled = numbers.map(num => num * 2);
console.log(doubled);

// filter() - Returns matching elements
let even = numbers.filter(num => num % 2 === 0);
console.log(even);

// reduce() - Reduces array to one value
let sum = numbers.reduce((total, num) => {
    return total + num;
}, 0);

console.log(sum); // 15

// reduceRight()
let result = numbers.reduceRight((total, num) => {
    return total + num;
}, "");

console.log(result);

// flat()
let nested = [1, 2, [3, 4, [5, 6]]];
console.log(nested.flat(2));

// flatMap()
let data = [1, 2, 3];

let output = data.flatMap(num => [num, num * 2]);

console.log(output);
