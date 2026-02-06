// let and const is used to create vatiables 
//in js every variables need a name. Varaibles needs to be a single words and therefore have no spaces
//to create variable names with multiple words we can use CAMEL CASE- homeCity- we start with a lowercase and capitalize the additional words
// To help us understand what's inside a variables we pick descriptive name- windyCity
// it isnot always goo to use short form such as highScore to hs. this is becsause you might forget.
// variable names can contain  numbers
// after creating a variable we used the equal to sign to store a value inside it 

const { log } = require("node:console")


let city1

let city


//DIFFERENCE btw const and let 
// We use const to declare variables whose values cannot change.
// const is a short for "constant"

// if we try to update a value stored in a const we get an error
//  const age = 90
//  let age = 91


 // However we can update let variables with assign = operator

 //UPDATING LET  VARIABLES 
 
 let currentStatus = "watching tutorials"
 currentStatus = "watching netflix"

 console.log(currentStatus);
 //we can update a let variable as often as we want 
 // we can also give variables the values of other variables by setting one variabkes to the other.
// when we update a varaible it forgets its previous variables

 let defaultJob = "Coding"
 let currentJob = "Playing"

currentJob = defaultJob

console.log(currentJob);

//ADDING STRINGS
//strings are data type of any characteristics that have double or single quotes around them ...
//we can add strings together in js  using the + operators. This is called string expression


console.log("followes:" + "59");

const numOfFollowers = 44
console.log("followers:" + numOfFollowers)

const temperature = "14"
console.log(temperature + " degrees")


//NUMBER VALUES
//These are another kind of data types without quotes around them. 
const numOfLikes = 5 
console.log(numOfLikes);

// we can create an expression with numbers too using different operators 
//operators  +, -, /, *
// we have the modulus operator % in javascript. It gives you the result of the remainder of a division 
console.log(115%8) 
