// When we create a variable, we assign it a value 
// SELF assignment  is when we set a varaible to its own value. 


// let wallet = 3 
// wallet = wallet 

// //since we can set self-assign variables, we can increase or decrease variables set to numbers 
// wallet = wallet + 2
// console.log(wallet) //5

// wallet = wallet - 1
// console.log(wallet) //4
//self-assigning  variables let us track data that changes over time. 

let nameInfo = "Nigerian President: ";
nameInfo = nameInfo + "Bola"
console.log(nameInfo) //account name: John
nameInfo = nameInfo + " Tinubu "
console.log(nameInfo) //account name: John Doe

//we can also use the += and -= operators to self-assign variables. 

let score = 10
score += 5 //same as score = score + 5
console.log(score) //15

//rather than rewriting the variable's name we can use the += operator to add to it. 

score -= 3 //same as score = score - 3
console.log(score) //12

//increment and decrement operators
// we can also use the ++ and -- operators to increase or decrease a variable by 1.


