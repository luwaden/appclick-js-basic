//array filter
//The filter() method creates a new array with all elements that pass the test implemented by the provided function.

const digitInFives = [5,10, 15, 20, 25, 30, 35, 40];
//We want to filter out numbers that are greater than or equal to 25.

const filteredNumbers = digitInFives.filter(function(number){
    return number >= 25;
}); 
console.log(filteredNumbers); // [25, 30, 35, 40]

const participant = ['Alice', 'Bob', 'daniel', 'debbie', 'Charlie', 'David', 'Eve'];

const dNames = participant.filter(function(name){
    return name[0] === "D"
});

console.log(dNames); // ['daniel', 'debbie', 'David']

//To tell the .filter() function which values to store in the new array , the inline function must return a boolean value (true or false). we usally wrote a conditional involving the array or index that results in a boolean value 

const examScores = [45, 67, 89, 90, 34, 76, 88, 92];
const scoreArr = examScores.filter(function(score){
    return score >= 70;
})
console.log(scoreArr);


//if we include a second parameter in the filter function(), we can access the index of each element along with the array value.

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', ];

const workDays = weekdays.filter(function(day, index){
    return (index > 0 && index < 6);
})

console.log(workDays);

// to simplify the syntax further, we can use arrow functions with the filter method.
const mixedNumbers = [10, 15, 22, 33, 40, 55, 60, 77, 80];
const evenNumbers = mixedNumbers.filter(number => number % 2 === 0);

console.log(evenNumbers); // [10, 22, 40, 60, 80]   