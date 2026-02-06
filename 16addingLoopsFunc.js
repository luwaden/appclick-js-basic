//why do we add loops to function



//if we have to repeat the same instructions more than pnce, we can add a loop inside a function. 
function displayNumbers (){
    for (let i = 1; i <=3; i++){
        //console.log(" i is actuall less than " + i);
        
    }
}
displayNumbers()

//We can use a parameter to get different from the same loop
//adding loops to functions maked tedioustasksfast and flexible
function displayParams(message){
     for (let i = 1; i <=3; i++){
        //console.log( i + message );
        
     }
}

displayParams("I am the main Params ")
   

function multipleParams(multiplier){
    for (let i = 1; i <=5; i++){
        //console.log(i * multiplier);    
}}

multipleParams(3);

function displayCountdown(startNumber){
    for (let i = startNumber; i >= 1; i--){
        //console.log(i);
    }}

displayCountdown(5);


//LOOPING OVER ARRAYS


const classGrades = [85, 92, 78, 90, 88];
const classGrades2 = [50, 60, 70, 80, ];


//To retreive each array element inside a foor loop, we use the syntax arrayName[index], where index is the current position of the loop.
function retreiveGrade(classGrades){
    for (let index = 0; index < classGrades.length; index++){
       // console.log(classGrades[index]);
        
    }
}
retreiveGrade(classGrades);




const grades = [90, 80, 70, 60, 50];
const searchGrade = 70;

function findGrade(grades,search ){
    for (let i = 0; i < grades.length; i++){
        if (grades[i] === search){
            //console.log('the grades exists!');
            break
            
        }
}}
findGrade(grades,searchGrade);

//we can also use multiple arrays with a function to perform a specific action su as finding common array element 

const oneArray = [1, 2, 3, 4, 5, 0];
const anotherArray = [4, 5, 6, 7, 8, 0];

function compareSameIndex(oneArray, anotherArray){
    for (let i = 0; i < oneArray.length; i++){
        if (oneArray[i] === anotherArray[i]){
            console.log("the common element in same position is " + oneArray[i]);
            return;
        }
    }
}
 compareSameIndex(oneArray, anotherArray);

//nested loops in functions
//A nested loop is a loop inside another loop. The inner loop runs completely every time the outer loop runs once.

function compareAnywhere(oneArray, anotherArray) {
    for (let i = 0; i < oneArray.length; i++) {
        for (let j = 0; j < anotherArray.length; j++) {
            if (oneArray[i] === anotherArray[j]) {
                console.log("The common element is " + oneArray[i]);
                 // stop after first match
            }
        }
    }
}

compareAnywhere(oneArray, anotherArray);
//In this example, for each element in oneArray, the inner loop checks all elements in anotherArray for a match.



