//ARRAY
//Array can been seen as a special type of object used to store multiple values in a single variable.
let fruits = ["Apple", "Banana", "Orange"]
console.log(fruits) //["Apple", "Banana", "Orange"]

//the value of an array are called elements. Each element in an array has a numeric position called an index.
//In JavaScript, array indexes start at 0. This means that the first element is at index 0, the second element is at index 1, and so on.
//an array can hold values of different data types, including numbers, strings, and even other arrays or objects.
let mixedArray = [42, "Hello", true, [1, 2, 3], {name: "John"}]
console.log(mixedArray) //[42, "Hello", true, [1, 2, 3], {name: "John"}]


//we can access elements in an array using their index.
console.log(mixedArray[3]);

console.log(fruits[0]) //Apple
console.log(fruits[1]) //Banana
console.log(fruits[2]) //Orange


// To updtae an element in an array, we can use its index to assign a new value.
const temperature = [72, 75, 78, 80]
temperature[2] = 79 //update the third element (index 2) to 79
console.log(temperature) //[72, 75, 79, 80]
// we can change the value of an element within array assignto const variable.
// but we cannot reassign that variable to a new array or data type.
// temperature = [60, 65, 70] //this will cause an error


//========PUSH & POP METHODS===========
//we can use the push method to add elements to the end of an array.
const universities = ["Harvard", "Stanford", "MIT"]
universities.push("Yale") //add "Yale" to the end of the array
console.log(universities) //["Harvard", "Stanford", "MIT", "Yale"]

universities.push("Princeton", "Columbia", "Unibadan") //add multiple elements



//we can use the pop method to remove the last element from an array.
const toDoList = ["Buy groceries", "Clean the house", "Pay bills", "visit doctor"]
const emergencyTask = toDoList.pop() //remove the last element and store it in lastTask
console.log(toDoList) //["Buy groceries", "Clean the house"]
console.log(emergencyTask) //"visit doctor"


//we can also use the pop method on an empty array. It will return undefined and not cause an error.
const emptyArray = []
const removedElement = emptyArray.pop()
console.log(removedElement) //undefined

//========SHIFT & UNSHIFT METHODS===========
//we can use the unshift method to add elements to the beginning of an array.
const colors = ["Blue", "Green", "Yellow"]
colors.unshift("Red") //add "Red" to the beginning of the array
console.log(colors) //["Red", "Blue", "Green", "Yellow"]

//we can use the shift method to remove the first element from an array.
const animals = ["Dog", "Cat", "Elephant", "Lion"]
const firstAnimal = animals.shift() //remove the first element and store it in firstAnimal
console.log(animals) //["Cat", "Elephant", "Lion"]
console.log(firstAnimal) //"Dog"
//we can also use the shift method on an empty array. It will return undefined and not cause an error.
const anotherEmptyArray = []
const removedFirstElement = anotherEmptyArray.shift()
console.log(removedFirstElement) //undefined

//========ARRAY LENGTH PROPERTY===========
//we can use the length property to get the number of elements in an array.
const cities = ["New York", "Los Angeles", "Chicago", "Houston", "Phoenix"]
console.log(cities.length) //5  
//Even if the array is empty, it still has a length property that returns 0.
const noCities = []
console.log(noCities.length) //0

