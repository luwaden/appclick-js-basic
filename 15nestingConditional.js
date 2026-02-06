// ============NESTING CONDITIONALS=========
//We know that functions are blocks of code. That means nested instructions are surrounded by braces and have extra space on the left side. 

function isRentingAge(age){
    if (age >= 21){
        console.log('approved to drive') //the space to the left is called indentation 
    }
    console.log('complete');
    
}
isRentingAge(9)

//what is going on here 
function displaySalary(salary){
    if(salary < 2100){
        salary = salary + 500
    }
    console.log(salary);
}
displaySalary(2000)



function discountedPrice(cost){
    let discountedPrice
        if (cost > 2000){
            discount= cost * 0.8 
            cost = cost - discount;
        } else if (cost >= 500){
            discount = cost * 0.1
            cost = cost - discount
        }
        console.log(cost);
        
} 
discountedPrice()