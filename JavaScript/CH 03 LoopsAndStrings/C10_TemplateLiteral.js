//Previously you see that there is a method of creating a string is using template literals.

let obj = {
    item: "Laptop",
    price : 1000,
}

console.log("The price of the " + obj.item + " is " + obj.price + " dollars.");

//But with template literals, you can write the same code in a more readable way.

console.log(`The price of the ${obj.item} is ${obj.price} dollars.`);
    // this thing is also known as stirng interpolation.
    // -> String interpolation is done using ${expression} inside the backticks (``) of template literals.





// Some of the imp string methods are as follows:   
// .toUpperCase() - converts the string to uppercase letters.
// .toLowerCase() - converts the string to lowercase letters.
// .trim() - removes whitespace from both ends of a string.
// .includes() - checks if a string contains a specified substring.
// .split() - splits a string into an array of substrings based on a specified separator.
// .join() - joins an array of strings into a single string with a specified separator.
// .replace() - replaces a specified substring with another substring in a string.
// .slice() - extracts a section of a string and returns it as a new string.
// .substring() - extracts a section of a string between two specified indices and returns it as a new string.
// .charAt() - returns the character at a specified index in a string.
// .indexOf() - returns the index of the first occurrence of a specified substring in a string.
// .lastIndexOf() - returns the index of the last occurrence of a specified substring in a string.
// .match() - searches a string for a specified pattern and returns an array of matches.
// .search() - searches a string for a specified pattern and returns the index of the first match.
