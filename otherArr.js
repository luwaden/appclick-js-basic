//forEach()
//map()
//find()
//every()
//sort()
//join()
//concat()

//JOIN()
// join() is an array method.
// It is used to join all items in an array into one string.

// So:
// You start with an array
// You end with one string

const words = ["Hello", "World"];
const sentence = words.join(" ");
console.log(sentence); // "Hello World"

// The separator is:

// what you want to put between the items
// Common separators:
// " " (space)
// ","
// "-"
// " | "

const arr = ["a", "b", "c"];
arr.join(",");
console.log(arr);


const message = ["I", "love", "JavaScript"];
console.log(message.join("|"));
console.log(message);
