//UNDERSTANDING FUNCTIONS 

//-----NAMING FUNCTIONS
// Functio names should be descriptive and should indicate the main purpose of the function 

function getName(fullNmae){
    return nickName[0]
}

const nickName=['Don', 'Joe']
const firstNickName = getName(nickName)



//Functions that return booleans often start with is 
function isFreezing(temperature){
    return temperature < 0 
}
const freezing = isFreezing(-3)
console.log(freezing);


//function names should be consistent. If one function name is called calculateDiffernece, a similar one should have the same verb




//------ function as black boxes 
//A function output doesnt have to be the same as the inout
function isRentingAge(age){
    console.log(age >= 25)
}
isRentingAge(25)


//function with arrays 
// when we pass arrays to function we can choose among a number of results based on the arrays. 



//for this functio:
// 1) we can display the entire results
// 2) we can also display the length of the array. using length
// 3) we can also display a single element in the array 
function displayArrayNames(names ){
    console.log(names);
    console.log(names.length);
    console.log(names[0]);
    
}
const arrayNames = ['Laurel', 'Yanni', 'Tinubu', 'obasanjo']
displayArrayNames (arrayNames)

//often times we pass an array into a function because we want to return a part of it 

function displayStudents(names ){
    
    return names[0];
    
}
const arrayStudents = ['Laurel', 'Yanni', 'Tinubu', 'obasanjo']
displayArrayNames (arrayStudents)


//We can use multiple element from an array to return a certain kind of output 
function getListOfNames(names){
    return names[0] + " " + names[1];
}
const listOfNames =  ['Laurel', 'Yanni', 'Tinubu', 'obasanjo']
const list = getListOfNames(listOfNames)
console.log(`This is the list of names: ${list}`)




