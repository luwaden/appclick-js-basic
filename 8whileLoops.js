// WHILE LOOP
//To build a larger programs and websites, we often repeat lines of code using a WHILE LOOP
//Using a while loop to repeat lines of code start with the while keyword. 

// While (true);{
//     console.log("and again");
    
// }

//A while loop repeats its code while its condition its true
//it will repeat the code in this braces {} it is called the loop body.
//however if a while stays true forever, it will create an infinite loop that never ends.which can crash the system.


//STOPPPING A WHILE LOOP
let keepGoing = true;

while (keepGoing === true) {
    console.log("keepGoing: " + keepGoing)
    keepGoing = false; //this will stop the loop after one iteration
    console.log("keepGoing: " + keepGoing);
    
}

let isLoading = false;
while (isLoading === true) {
    console.log("isLoading: " + isLoading);
    isLoading = true
}
//  
//what will happen to this loop? nothing will happen because the condition is false from the beginning.


//TO CONTROL A WHILE LOOP
let counter  = 0;
//then we use a comparison operator to compare the counter to a number.
while (counter < 5) {
    console.log("counter: " + counter);
    counter = counter + 1; //this will increase the counter by 1 each time the loop runs.
}
//now what is happening here is that the loop will run as long as the initial counter varable  is less than 5.
//when the intial  counter finally  reaches 5, the condition will be false and the loop will have no chioce but to  stop.

//therfore it is the condition that controls how many times the loop will run.

//we can also use the += operator to increase the counter by 1
let count = 0;
while (count < 3) {
    count += 1; //this will increase the counter by 1 each time the loop runs.
    console.log("count: " + count); //this code won't start from 0 because the increment is before the console log.
}


let points = 0;
while (points < 10) {
    console.log("points: " + points);
    points += 2; //this will increase the counter by 2 each time the loop runs.
}

//while loops condition that are equalto
let number = 1;
 while (number <= 5) {
    console.log("Equal to number: " + number);
    number ++; //this will increase the counter by 1 each time the loop runs.
 }