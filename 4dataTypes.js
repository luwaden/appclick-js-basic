// A number is like a measuring cup (holds quantities)
// A string is like a labeled box (holds text)
// An object is like a filing cabinet (holds organized information)
// An array is like a numbered list (holds ordered items)




// JavaScript - type is determined at runtime
let newName = "John";  // name is a string
let age = 25;       // age is a number
newName = 123;         // ✅ OK: name is now a number


// How JavaScript Determines Type at Runtime
// JavaScript uses the typeof operator and internal type checking:
let mystery = 42;
console.log(typeof mystery); // "number"

mystery = "hello";
console.log(typeof mystery); // "string"

mystery = true;
console.log(typeof mystery); // "boolean"


// STRING
// Definition:

// Simple: Text data enclosed in quotes
// Technical: A sequence of characters (UTF-16 encoded)

// Strings are immutable - you cannot change individual characters.
let greeting = "Hello";
greeting[0] = "Y"; // This does NOTHING in JavaScript
console.log(greeting); // Still "Hello"

// To "change" a string, you must create a new string:

let greeting = "Hello";
greeting = "Y" + greeting.slice(1); // Creates new string "Yello"


//COMMON OPERATIONS
let text = "JavaScript";

// Length
console.log(text.length); // 10

// Access characters (read-only)
console.log(text[0]); // "J"
console.log(text.charAt(0)); // "J"

// Case conversion (creates new string)
console.log(text.toUpperCase()); // "JAVASCRIPT"
console.log(text.toLowerCase()); // "javascript"

// Slicing and substrings
console.log(text.slice(0, 4)); // "Java"
console.log(text.substring(4)); // "Script"

// Searching
console.log(text.indexOf("Script")); // 4
console.log(text.includes("Java")); // true

// Splitting
console.log("a,b,c".split(",")); // ["a", "b", "c"]

// Template literals (modern way)
let varName = "Alice";
let varAge = 25;
console.log(`${varName} is ${varAge} years old`); // "Alice is 25 years old"



// NUMBER
// Definition:

// Simple: Numeric values (integers and decimals)
// Technical: 64-bit floating-point (IEEE 754 standard)

// Memory Behavior:
// Numbers are stored directly in the stack memory.

// JavaScript has only ONE number type
console.log(typeof 42);      // "number"
console.log(typeof 3.14);    // "number"
console.log(typeof -100);    // "number"

// Special number values
console.log(typeof Infinity);  // "number"
console.log(typeof -Infinity); // "number"
console.log(typeof NaN);       // "number" (Not a Number is... a number 🤯)

// Checking for NaN
console.log(NaN === NaN); // false (NaN is not equal to itself!)
console.log(Number.isNaN(NaN)); // true (correct way)


let num = 42;

// Basic arithmetic
console.log(10 + 5);  // 15
console.log(10 - 5);  // 5
console.log(10 * 5);  // 50
console.log(10 / 5);  // 2
console.log(10 % 3);  // 1 (remainder/modulo)
console.log(2 ** 3);  // 8 (exponentiation)

// Math object
console.log(Math.round(4.7));   // 5
console.log(Math.floor(4.7));   // 4
console.log(Math.ceil(4.1));    // 5
console.log(Math.random());     // Random between 0 and 1
console.log(Math.max(1, 5, 3)); // 5
console.log(Math.min(1, 5, 3)); // 1

// Parsing strings to numbers
console.log(parseInt("42"));       // 42
console.log(parseFloat("3.14"));   // 3.14
console.log(Number("42"));         // 42
console.log(+"42");                // 42 (unary plus operator)

// Checking number types
console.log(Number.isInteger(42));   // true
console.log(Number.isInteger(3.14)); // false























































































































































































































































































































































































































































































































































































































