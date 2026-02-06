//FOR LOOPS
//Using for loops, we can rewrite the same program making it easier for other programmer to understand

for (let iAmALoop = 1; iAmALoop < 5; iAmALoop++) {
    console.log("i: " + iAmALoop);
}

//A for loop let us create the counter variable inside the parentheses like let iAmALoop = 0
//then we set the condition for the loop to run iAmALoop < 5
//finally we set how much we want to increase the counter after each iteration iAmALoop++
//the code inside the braces {} is the loop body that will run as long as the condition is true.

//the fact is for loops is an advance form of while loops.
//just that the variable was define in the bracket of the for loop instead of outside the loop like in while loops.
// the increment is also defined in the for loop bracket instead of the braces bracket in the while loop.

//standardly instead of naming the counter variable iAmALoop, we use i or j or k for short.

for (let i = 0; i < 3; i++) {
    console.log("i: " + i);
}


// LOOPING DOWNWARDS
for (let j = 5; j > 0; j--) {
    console.log("j: " + j);
}
//we can also loop downwards by setting the counter to a higher number and decreasing it each time.
for (let k = -21; k > 0 ; k--) {
    console.log("k: " + k);
}
//this loop wont run its code because the condition is already false from the beginning.

for (let m = 10; m >= 0; m++) {
    console.log("m: " + m);
}
//this loop is an endless loop 



//FOR OF LOOP 
//The for...of loop is a simpler way to iterate over iterable objects like arrays, strings, maps, and sets. It provides a more readable syntax compared to traditional for loops when you want to access each element directly.
const colors = ['red', 'green', 'blue', 'yellow'];

for (const color of colors) {
    console.log(color);
}

const testScores = [85, 90, 78, 92, 88];

const arr = []
for (const score of testScores) {
   if(score >= 90){
    arr.push(score)
   }
}

console.log(arr);
