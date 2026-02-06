//Mapping with ARRAY

//if we wanted to modify each element in an array, and store the result in a new array how do we do it. 

//One way is to use a for loop to iterate over each element, modify it, and push the result into a new array.

const numbers = [1,2,3,4,5];
const doubledNumbers = [];

for (let i = 0; i < numbers.length; i++){
    doubledNumbers.push(numbers[i] * 2);
}
//console.log(doubledNumbers); // [2,4,6,8,10]

//However, JavaScript provides a more concise way to achieve this using the array map method. The map method creates a new array populated with the results of calling a provided function on every element in the calling array.   

const temperature = [32, 68, 100, 212];

const celsius = temperature.map(function(temp){
    return (temp - 32) * 5/9;
});
//console.log(celsius); // [0, 20, 37.77777777777778, 100]


//before we modify the arrray values we need to pass them to the function .
///we do that by adding a parametr to the inline function inside the map method.

const values = [10, 23, 35, 40];

const evenOrOdd= values.map(function(value){
    if (value % 2 === 0){
        return 'even';
    } else {
        return 'odd';
    }       
})
console.log(evenOrOdd); // ['even', 'even', 'even', 'even']

//adding  a second parameter allows us to access each iteration's index along with the array value

const fruits = ['apple', 'banana', 'cherry', 'date'];

const fruitInfo = fruits.map(function(fruit,  index){
    return `Fruit at index ${index} is ${fruit}`;
});

console.log(fruitInfo);


//in this example, for each fruit in the fruits array, the map method calls the inline function, passing the fruit and its index as arguments. The function returns a string that includes both the index and the fruit name, which is then collected into the new fruitInfo array.

//In order to tell the .map() function what value to store in the new array, the inline function must must return a value. If no value is returned, the new array will be filled with undefined values.

//To simplify the syntax further, we can use arrow functions with the map method.

const states = ['lagos', 'abuja', 'rivers', 'kano'];
const uppercasedStates = states.map(state => state.toUpperCase());

console.log(uppercasedStates); // ['LAGOS', 'ABUJA', 'RIVERS', 'KANO']

//.maps doesnt work only with arrays of primitive values like numbers and strings. It can also be used with arrays of objects to transform or extract specific properties.

const names = ['Alice', 'Bob', 'Charlie'];

const nameLengths = names.map(name => name.length);
console.log(nameLengths);



