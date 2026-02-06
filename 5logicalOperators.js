// The AND operator && returns true if only all the conditions are ture 

let isBatteryOn = true
let isSwitchOn = true

console.log(isBatteryOn && isSwitchOn);

//The && operators will return false if one or more conditions are false
 let isLightOn = true
let isSolarOn = false

console.log(isSolarOn && isLightOn);


//we use the OR  || operator to return a true result as long as at least one of the conditions is true 
let babyIsSleeping = true
let babyIsAwake = false

console.log(babyIsSleeping || babyIsAwake);


//we can use the ! to negate logical expression as well 
let isMachineOn = true
let isMachineOff = false
machineResult = !isMachineOff && isMachineOn

console.log("machine status is: " + machineResult)

let isLoanApproved = true
let cash = 3000
let cost = 4000
const isCarBought = isLoanApproved || (cash > cost)

console.log(`approved loan : ${isCarBought}`);

