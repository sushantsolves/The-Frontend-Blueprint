 // ============================================================
 // 4. FOR...IN LOOP
 // ============================================================

 // Definition:
 // A for...in loop iterates over the enumerable string-keyed
 // properties of an object.

 // Syntax:
 // for (let key in object) {
 //     // Code
 // }

 // Example:

 let student = {
     name: "Sushant",
     age: 20,
     course: "CSE"
 };

 for (let key in student) {
     console.log(key, student[key]);
 }

 // Output:
 // name Sushant
 // age 20
 // course CSE

 // NOTE:
 // for...in is mainly used for objects.
 // Avoid using it when you specifically need array values.
