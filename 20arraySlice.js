// What is slice()?
// slice() is an array method.
// 👉 It is used to copy part of an array.
// ⚠️ Important:
// slice() does NOT change the original array
// It creates a new array

// ======array.slice(startIndex, endIndex);
// 1️⃣ startIndex
// Where to start copying
// Counting starts from 0
// This index is included

// 2️⃣ endIndex
// Where to stop copying
// This index is NOT included

const arr = ["a", "b", "c", "d", "e", "f"];
const arrSlice = arr.slice(1, 3);
// Meaning:
// Start at index 1 → "b"
// Stop before index 3 → "d"

console.log(arrSlice); // ["b", "c"]
console.log(arr); // ["a", "b", "c", "d", "e", "f"] 


// We use slice() when we want to:

// ✔️ Copy part of an array
// ✔️ Keep the original array safe
// ✔️ Get a new array to work with
// ✔️ Avoid changing data by mistake


// What does slice() return?
// slice() returns:
// a new array
// with copied values
// Very important rule
// slice() is only for copying, not editing.

//USING NEGATIVE INDEXES WITH SLICE()
// We can also use negative indexes with slice()
// Negative indexes count from the end of the array
// -1 is the last item
// -2 is the second last item, and so on
const letters = ["A", "B", "C", "D", "E", "F"];
const lastTwoLetters = letters.slice(-2);
console.log(lastTwoLetters); // ["E", "F"]