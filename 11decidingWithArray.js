//========DECIDING WITH ARRAY===========


//we can use the length of an array to create conditional statements or loops that depend on its number of elements.
const carBrands = ["Toyota", "Honda", "Ford"]

if (carBrands.length > 3) {
    console.log("There are many car brands.")
} else {
    console.log("There are a few car brands.")
} //There are a few car brands.


//We can use the length of an array to create a for loops that go through all of its elements.
//For that we repeat a loop as many times as there are elements in the array using the length property.
const cities = ["New York", "Los Angeles", "Chicago", "Houston"]
for (let cityIndex = 0; cityIndex < cities.length; cityIndex++) {
    console.log(cities[cityIndex])
}
//output:
//New York
//Los Angeles
//Chicago
//Houston


//we can also use the length property to access the last element of an array.
const languages = ["JavaScript", "Python", "Java", "C++", "golang", "c#", "rust"]
const lastLanguage = languages[1]
const langPostion = languages.indexOf("ruby on rails ")
console.log("this is lang position " + langPostion) //"C++"




//========ARRAY INDEXOF METHOD===========
//we can use the indexOf method to find the index of a specific element in an array.
const fruitsList = ["Apple", "Banana", "Orange", "Mango"]
const indexOfOrange = fruitsList.indexOf("Orange")
console.log(indexOfOrange) //2

const indexOfGrapes = fruitsList.indexOf("Grapes")
console.log(indexOfGrapes) //-1 (not found)
//if the element is not found, indexOf returns -1.

//we can use the indexOf method in conditional statements to check if an element exists in an array.
const programmingLanguages = ["JavaScript", "Python", "Java", "C++"]
if (programmingLanguages.indexOf("Python") !== -1) {
    console.log("Python is in the list.")
} else {
    console.log("Python is not in the list.")
} //Python is in the list.



//we can also use the indexOf method to find the position of an element before updating or removing it.
const sports = ["Soccer", "Basketball", "Tennis", "Baseball"]
const indexOfTennis = sports.indexOf("Tennis")  
if (indexOfTennis !== -1) {
    sports[indexOfTennis] = "Table Tennis" //update "Tennis" to "Table Tennis"
}
console.log(sports) //["Soccer", "Basketball", "Table Tennis", "Baseball"]

const indexOfBaseball = sports.indexOf("Baseball")  
if (indexOfBaseball !== -1) {
    sports.splice(indexOfBaseball, 1) //remove "Baseball"
}   


