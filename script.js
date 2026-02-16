// object
// destructuring

// Array
// Copy

// references

// let a = 4;
// let b;
// a = b
// console.log(b);


// const employee = {
//     name:"Alice",
//     age:45,
//     phone:3456788,
//     designation: {
//         desig_name : "Admin",
//         salary: 70000
//     }
// }
// reference / reference copy
// const copy = employee;
// copy.age = 60;
// -------------------------------------

// Shallow copy
// const shallowCopy = {...employee}
// shallowCopy.age = 60;
// shallowCopy.name = "Bob"
// shallowCopy.designation.desig_name = "Manager"





// Deep Copy

// const deepCopy  = JSON.parse(JSON.stringify(employee))
// deepCopy.designation.salary = 90000;

// console.log("Actual data", employee);
// // console.log("shallow copy", shallowCopy);
// console.log("Deep copy", deepCopy);


// ----------------------------------------------
// Array (non- premitive)- (Mutable)
// Collection of data (array - ordered collection)
// element , index
// index = 0 , 1 ,2 ,3 ,4 ...

// two ways to create array
// 1) array literal

// const arr = ["apple", "grapes", "mango"] 
// reading the values / accessing the values
// console.log(arr[2]);
// update the values
// arr[1] = "new value"
// console.log(arr);
// create the element
// arr[5] = "fifth value"
// console.log(arr);



// ---------
// Array methods 
// const arr = ["apple", "grapes", "mango"] 
// arr.push("cherry") // add element to the end of the array
// arr.unshift("new value") // add element to the first place of array
// arr.pop() //removes the last element of the array
// arr.shift() // remove the first element of the array
// console.log(arr);
// console.log(arr.indexOf("grapes"));  // return the index value
// console.log(arr.includes("cherry")); // check the existence of the element (boolean)
// loop
// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i]);
// }

// for of
// for(const element of arr){
//     console.log(element);
// }

// Solution of these loops- array method 
// forEach()

// arr.forEach((element)=> console.log(element))

// 2) Array constructor method

// const arr = new Array(5)
// console.log(arr);

// Probelem 1

const fruits = ["apple", "banana", "mango"];
console.log(fruits);


// ------------------------------------------

// probelm 2 

const numbers = new Array(10, 20, 30);

console.log(numbers[0]);
console.log(numbers[1]);
console.log(numbers[2]);

// --------------------------------------------

// probelem 3 
const items = ["pen", "pencil", "eraser"];

console.log(items[0]); // First item
console.log(items[1]); // Second item
console.log(items[2]); // Third item

// ----------------------------------------

// probelem 4
const colors = ["red", "blue"];
colors[colors.length] = "green";

console.log(colors);


// --------------------------------------

// probelem 5
const students = ["Ali", "Sara", "Bilal", "Zain", "Areeba"];

students[2] = "Omar";

console.log(students);


// ----------------------------------

// probelem 6
const arr = ["start", "middle", "end"];

arr[0] = "first";                 // replace first
arr[arr.length - 1] = "last";     // replace last

console.log(arr);


