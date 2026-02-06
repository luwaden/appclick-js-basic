//FUNCTIONS
//is like grouping related codetogether 

function greetUser (){
    console.log(
        'good morning anna')
}


greetUser()

// creeating parameter 
//Sometimes function need specific information to help them perform their tasks
// we can pass specific information to just one  function 
function greetRon(name){
    
    console.log('hello ' + name);
}
greetRon('shola')
greetRon('fola')

//Parameter acts like a variable that store a value. it doesnt have a value inside just yet though. 



//==============Using mULTIPLE Parameters ======
//we can add an extra comma followed the second value to have a multiple parameters

function display(firstName, lastName){
    console.log(firstName + " " + lastName + " are married ");
    
}

display('bimbo', 'kunle')
// we can add as many parameter as we want. 
