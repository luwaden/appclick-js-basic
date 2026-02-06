//ARRAY REDUCE
// Sometimes we need to convert a series of array to a single value or to a different data type. We can use the reduce() method to do this.
//The reduce() method executes a reducer function (that you provide) on each element of the array, resulting in a single output value.
//an old way of reduce 
const numbers = [1, 2, 3, 4, 5];
let total =  0;
for(const number of numbers){
    total += number;
}

console.log(total); // 15

//using array reduce method
// Think of reduce() as a “combiner”
// It combines all items in an array into one final result.

const nums = [1, 2, 3, 4, 5];
const sum = nums.reduce(function(prev, curr){
    return prev + curr;
}, 2); // also called accumulaor and current

//Reduce functions needs two parameters: te first to access the result of the previous reduction, and the second to access the current value. 


// The two important parameters
// 1️⃣ Accumulator (prev)
// This holds the result so far
// It “accumulates” (stores) the result as we move through the array
// It starts with the starting value

// 2️⃣ Current value (curr)
// This is the current item in the array
// It changes on every loop
// reduce() iterates through an array and at each value, performs an operate with the two parameters until it arrives at a single value. 

// That 0 is the starting value for prev.

// Without it:

// JavaScript will use the first item in the array

// That can cause confusion or bugs

// ✅ Best practice: always provide a starting value

const digit = [1, 2, 3, 4];

const result = digit.reduce(function(prev, curr) {
    return prev * curr;
}, 1);

console.log(result); // 24



const fruits = ["apple", "banana", "apple", "orange", "banana"];

const countFruits = fruits.reduce(function(prev, curr) {
    if (prev[curr]) {
        prev[curr]++;
    } else {
        prev[curr] = 1;
    }
    return prev;
}, {});

console.log(countFruits);

// Output: { apple: 2, banana: 2, orange: 1 }

