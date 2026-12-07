
/*
====================================================
       04. ADDING AND REMOVING ELEMENTS
====================================================
*/

let arr = [20, 30, 40];

// push() - Add at end
arr.push(50);
console.log(arr);

// pop() - Remove from end
arr.pop();
console.log(arr);

// unshift() - Add at beginning
arr.unshift(10);
console.log(arr);

// shift() - Remove from beginning
arr.shift();
console.log(arr);

// splice() - Add / Remove / Replace
let nums = [10, 20, 30, 40, 50];

// Remove 2 elements from index 1
nums.splice(1, 2);
console.log(nums);

// Add elements at index 1
nums.splice(1, 0, 15, 25);
console.log(nums);

// Replace elements
nums.splice(1, 1, 99);
console.log(nums);

// toSpliced() - Non-mutating version
let original = [10, 20, 30, 40];
let updated = original.toSpliced(1, 2);

console.log(original);
console.log(updated);
