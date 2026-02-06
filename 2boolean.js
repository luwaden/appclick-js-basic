//Booleans are data type for knowing if a data type is true or false 

const { log } = require("node:console")

const correct = true
log(correct)

//false
const status = false
log("Device charged: " + status)

//why are booleans not a string 
// "false" and flase the same value

//NEGATING VALUES 
// When we change a value to its opposite with ! we neagte it 
// we put ! sign before true, false or any value to negates it.
// ! means not 

// !false = true
// !true = false

log("Device is charging: " + !status)

const isMorning = true

log('12pm means we are in the afternoon:' + !isMorning)