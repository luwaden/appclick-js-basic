//array splice
//The splice() method changes the contents of an array by removing or replacing existing elements and/or adding new elements in place.

// array.splice(startIndex, deleteCount, item1, item2, ...);

// 1️⃣ startIndex
// Where to start in the array
// Counting starts from 0

// 2️⃣ deleteCount
// How many items to remove

// 3️⃣ items (optional)
// Items to add at that position

const arr = ["a", "b", "c", "d", "e"];
const arrRemoved = arr.splice(1, 2);
console.log(arr); // ["a", "d", "e"]
// Here, we started at index 1 ("b") and removed 2 items ("b" and "c"). 


const numbers = [1, 2, 3, 4, 5];
numbers.splice(2, 1, 99,45, 78); //start at index 2, remove 1 item, and add 99
console.log(numbers); // [1, 2, 99, 4, 5]
// Here, we started at index 2 (the number 3), removed it, and added 99 in its place.