
/*
====================================================
                 JAVASCRIPT STRINGS
====================================================

1. INTRODUCTION
----------------------------------------------------
- A String is a sequence of characters.
- Used to store and manipulate text.
- Strings are immutable (cannot be changed directly).
- Strings can be created using:
    ""       Double quotes
    ''       Single quotes
    ``       Template literals
*/

let str1 = "Hello World";
let str2 = 'JavaScript';
let str3 = `Welcome`;


// 2. STRING LENGTH
// --------------------------------------------------
let text = "JavaScript";

console.log(text.length); // 10


// 3. ACCESSING CHARACTERS
// --------------------------------------------------
let name = "Sushant";

console.log(name[0]);       // S
console.log(name.charAt(2)); // s
console.log(name.at(-1));   // t (last character)


// 4. TEMPLATE LITERALS
// --------------------------------------------------
let firstName = "Sushant";
let age = 20;

console.log(`My name is ${firstName} and I am ${age} years old.`);

// ${} is used for embedding variables and expressions.


// 5. IMPORTANT STRING METHODS
// --------------------------------------------------

let str = "  Hello JavaScript  ";

// Case conversion
console.log(str.toUpperCase());
console.log(str.toLowerCase());

// Remove whitespace
console.log(str.trim());
console.log(str.trimStart());
console.log(str.trimEnd());

// Extract characters
console.log(str.slice(2, 7));
console.log(str.substring(2, 7));

// Character access
console.log(str.charAt(2));
console.log(str.charCodeAt(2));

// Searching
let sentence = "I love JavaScript";

console.log(sentence.indexOf("love"));     
console.log(sentence.lastIndexOf("a"));
console.log(sentence.includes("Java"));    
console.log(sentence.startsWith("I"));     
console.log(sentence.endsWith("Script"));  

// Replacing
console.log(sentence.replace("JavaScript", "Python"));
console.log(sentence.replaceAll("a", "@"));

// Repeating
console.log("Hi ".repeat(3));


// 6. SPLIT AND JOIN
// --------------------------------------------------

let languages = "Java,Python,JavaScript";

let arr = languages.split(",");

console.log(arr);
// ["Java", "Python", "JavaScript"]

console.log(arr.join(" | "));
// Java | Python | JavaScript


// 7. CONCATENATION
// --------------------------------------------------

let a = "Hello";
let b = "World";

console.log(a + " " + b);
console.log(a.concat(" ", b));


// 8. STRING IMMUTABILITY
// --------------------------------------------------

let original = "Hello";

original[0] = "Y";

console.log(original); // Hello (unchanged)

// Strings cannot be modified directly.
// Methods return a new string.


// 9. ESCAPE CHARACTERS
// --------------------------------------------------

console.log("Hello\nWorld"); // New line
console.log("Hello\tWorld"); // Tab
console.log("It's JavaScript");
console.log("He said \"Hello\"");


// 10. STRING COMPARISON
// --------------------------------------------------

console.log("apple" === "apple"); // true
console.log("apple" === "Apple"); // false

console.log("apple" < "banana"); // true

// Comparison is based on Unicode values.


// 11. STRING CONVERSION
// --------------------------------------------------

let num = 100;

let converted = String(num);

console.log(converted);        // "100"
console.log(typeof converted); // string


// 12. SEARCHING WITH REGULAR EXPRESSIONS
// --------------------------------------------------

let message = "JavaScript is awesome";

console.log(message.match(/a/g)); 
console.log(message.search(/awesome/));


// 13. USEFUL PRACTICAL EXAMPLES
// --------------------------------------------------

// Reverse a String
let word = "Hello";

let reversed = word.split("").reverse().join("");

console.log(reversed); // olleH


// Check Palindrome
let palindrome = "madam";

let isPalindrome = palindrome ===
    palindrome.split("").reverse().join("");

console.log(isPalindrome); // true


// Count Characters
let sample = "JavaScript";

console.log(sample.length);


// Count Vowels
let input = "javascript";
let count = 0;

for (let char of input) {
    if ("aeiou".includes(char)) {
        count++;
    }
}

console.log(count); // 3


// 14. IMPORTANT POINTS
// --------------------------------------------------
/*
1. Strings are immutable.
2. String indexing starts from 0.
3. length returns the number of UTF-16 code units.
4. slice(start, end) excludes the ending index.
5. trim() removes whitespace from both ends.
6. includes() returns a boolean.
7. split() converts a string into an array.
8. join() converts an array into a string.
9. Template literals support ${expression}.
10. Strings are primitive data types.
11. Use === for strict string comparison.
12. String methods generally return new strings.
*/


// 15. PRACTICE QUESTIONS
// --------------------------------------------------
/*
1. Reverse a given string without using reverse().
2. Check whether a string is a palindrome.
3. Count vowels and consonants in a string.
4. Find the frequency of each character.
5. Find the first non-repeating character.
6. Remove duplicate characters from a string.
7. Find the longest word in a sentence.
8. Check whether two strings are anagrams.
9. Count the occurrences of a given character.
10. Capitalize the first letter of every word.
*/

/*
====================================================
                  END OF STRINGS
====================================================
*/
