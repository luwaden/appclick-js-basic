//========= uSING RETURN TO FUNCTION ============
// Anything after a return statement doesnt excute. 

//====== RETURN KEYWORD 
//A function can return a value to the code that called it 


function userAge (number ){
    const age = "User Age: " + number;
    return age
}

console.log(userAge(56))

//A function can return any type of value such as string, number, booleanz
//In simple terms a return its answer or result to the name of its function 

function giveMeTen(){
    return 10
    //the 10 went into the giveMeTen()
}
console.log(giveMeTen());





//STOPPING FUNCTIONS WITH RETURN

function multiplyByten(number ){
    return number * 10 ;
    console.log("this won't get excuted")

}
const multiResult = multiplyByten(29)
console.log(multiResult);

//if we have multiple return statement, whichever one runs first exits the function
function multiplyByFive(number ){
    return number * 5;
    console.log("this won't get excuted")
    return
    "This Line doesn't execute"

}
const multiFive = multiplyByFive(20)
console.log(multiFive);

//If we use conditional statement we can use return to stop a function at different parts of the code based on the input 

//we can also Return statements at the end of the function and outside of any conditional statements are are run only if no condition have been met 

function getDiscount(age){
    if(age >= 65){
        return "50% off"
    }
    return "0% off"
}
const discount = getDiscount(9)
console.log(discount);



//We can use the last return statements to catch the last possible case.  

function getDiscount(age){
    if (age <= 18){
        return "50% OFF"
    }else if (age >= 65 ){
        return "30%"
    }
    return "FULL price "
}

const discounting =  getDiscount(25)
console.log(discount)