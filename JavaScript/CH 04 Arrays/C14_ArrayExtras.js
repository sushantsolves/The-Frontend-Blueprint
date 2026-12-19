let arr = [1,2,3,4,5,6,7];


//! Filter method in array 
let evenArr = arr.filter((val) => {
    return val > 3;     //condition to filter the array
});

console.log(evenArr);




//! Map in js
//-> Now map is somewhere like forEach but for Each don't return a array it just do some operations over the value, but you can now store those values after operations with map in a new Array.

let nums = [67, 52, 39];

let newArr = nums.map((val) => {
    return val*2;
})
console.log(newArr);



let calcSquare = (num) => {
    console.log(num*num);
};



//! Reduce method
var let = [1,2,3,4];

const output = arr.reduce((prev,curr) => {
    // return prev + curr;     //after each iteration the value started to get stored in the 'prev' variable and in the end, last prev value get returned.
    return prev > curr ? prev : curr;   //code to print the largest number.
});

console.log(output)