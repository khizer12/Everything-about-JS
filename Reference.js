
//Variables

//Declaration of variables

let a;

// Initialization/Assignment of variables

a = 10;

//together they look something like this

let b = 20;

//Variables are of 2 types Variables that can be changed and variables that cannot be changed

// the first one is called let and the second one is called const

const c = 30;

//let can be changed but const cannot be changed neither can it be redeclared later on

// Printing something on the console

console.log(a);
console.log(b);
console.log(c);

// This will print the value of a, b and c on the console

// To add a variable or a function to a print statement
console.log("The value of a is " + a);

console.log(`The value of b is ${b} and the value of c is ${c}`);

// This is called string interpolation and it is a way to add variables to a string 
// without having to concatenate them

// string cant be used to perform mathematical operations (you can declare a string by adding "" or '')
// but variables can be used to perform mathematical operations

// Booleans

let isOver18 = true;

// Booleans are used to represent true or false values


//Arthemetic Operators

let x = 10;
let y = 5;
// Addition
let sum = x + y; // 15
// Subtraction
let difference = x - y; // 5
// Multiplication
let product = x * y; // 50
// Division
let quotient = x / y; // 2
// Modulus
let remainder = x % y; // 0

// Comparison Operators
// Equal to
let isEqual = x == y; // false
// Not equal to
let isNotEqual = x != y; // true
// Greater than
let isGreaterThan = x > y;
// Less than
let isLessThan = x < y;
// Greater than or equal to
let isGreaterThanOrEqualTo = x >= y;
// Less than or equal to
let isLessThanOrEqualTo = x <= y;

// Logical Operators
// Logical AND
let and = (x > 5) && (y < 10); // true
// Logical OR
let or = (x > 15) || (y < 10); // true
// Logical NOT
let not = !(x > 5); // false

// Type conversion
let num = "10"; // this is a string
let convertedNum = Number(num); // this converts the string to a number
convertedNum+= 1; // this adds 1 to the converted number
console.log(convertedNum); // 11

// Math Object
Math.PI; // this gives the value of pi
Math.sqrt(16); // this gives the square root of 16 which is 4
Math.pow(2, 3); // this gives the value of 2 raised to the power of 3 which is 8
Math.random(); // this gives a random number between 0 and 1 
Math.E; // this gives the value of e which is approximately 2.71828
Math.round(4.7); // this rounds the number to the nearest integer which is 5
Math.floor(4.7); // this rounds the number down to the nearest integer which is 4
Math.ceil(4.7); // this rounds the number up to the nearest integer which is 5
Math.abs(-5); // this gives the absolute value of -5 which is 5
Math.max(1, 2, 3); // this gives the maximum value among the numbers which is 3
Math.min(1, 2, 3); // this gives the minimum value among the numbers which is 1
Math.sign(-5); // this gives the sign of the number which is -1 for negative numbers, 0 for zero and 1 for positive numbers
Math.trunc(4.7); // this truncates the decimal part of the number and gives the integer part which is 4
Math.log(10); // this gives the natural logarithm of 10 which is approximately 2.302585092994046
Math.exp(1); // this gives the value of e raised to the power of 1 which is approximately 2.71828
Math.sin(Math.PI / 2); // this gives the sine of pi/2 which is 1
Math.cos(0); // this gives the cosine of 0 which is 1
Math.tan(Math.PI / 4); // this gives the tangent of pi/4 which is 1
Math.asin(1); // this gives the arcsine of 1 which is pi/2
Math.acos(0); // this gives the arccosine of 0 which is pi/2
Math.atan(1); // this gives the arctangent of 1 which is pi/4
Math.atan2(1, 1); // this gives the arctangent of the quotient of its arguments which is pi/4
Math.hypot(3, 4); // this gives the square root of the sum of the squares of its arguments which is 5
Math.cbrt(27); // this gives the cube root of 27 which is 3
Math.clz32(1); // this gives the number of leading zero bits in the 32-bit binary representation of a number which is 31 for 1
Math.imul(2, 3); // this gives the result of the C-like 32-bit multiplication of the two arguments which is 6 for 2 and 3
Math.sign(0); // this gives the sign of 0 which is 0
Math.sign(-0); // this gives the sign of -0 which is -0 
Math.sign(5); // this gives the sign of 5 which is 1
Math.sign(-5); // this gives the sign of -5 which is -1


// If else statements

let age = 20;

if(age >= 18)
    {
        console.log("You are an adult");
    }
else if(age <= 60)
    {
        console.log("You are a senior citizen");
    }
else 
    {
        console.log("You are not an adult");
    }

// Terrenary Operator

let age = 20;

age >= 18 ? console.log("You are an adult") : console.log("You are not an adult");


// Switch case

let day = 1;

switch(day)
    {
        case 1:
            console.log("Monday");
            break;
        case 2:
            console.log("Tuesday");
            break;
        case 3:
            console.log("Wednesday");
            break;
        case 4:
            console.log("Thursday");
            break;
        default:
            console.log("Invalid day");
    }


// String Methods

let str = "Hello World";

str.length; // this gives the length of the string which is 11
str.toUpperCase(); // this converts the string to uppercase which is "HELLO WORLD"
str.toLowerCase(); // this converts the string to lowercase which is "hello world"
str.indexOf("o"); // this gives the index of the first occurrence of "o" which is 4
str.lastIndexOf("o"); // this gives the index of the last occurrence of "o" which is 7
str.slice(0, 5); // this gives the substring from index 0 to index 5 which is "Hello"
str.substring(0, 5); // this gives the substring from index 0 to index 5 which is "Hello"
str.substr(0, 5); // this gives the substring from index 0 to index 5 which is "Hello"
str.replace("World", "Everyone"); // this replaces "World" with "Everyone" which is "Hello Everyone"
str.split(" "); // this splits the string into an array of substrings based on the separator which is " " in this case and gives ["Hello", "World"]
str.trim(); // this removes the whitespace from both ends of the string which is "Hello World" in this case
str.charAt(0); // this gives the character at index 0 which is "H"
str.charCodeAt(0); // this gives the Unicode value of the character at index 0 which is 72 for "H"
str.includes("World"); // this checks if the string includes "World" and returns true
str.startsWith("Hello"); // this checks if the string starts with "Hello" and returns true
str.endsWith("World"); // this checks if the string ends with "World" and returns true
str.repeat(3); // this repeats the string 3 times which is "Hello WorldHello WorldHello World"
str.padStart(20, " ");// this pads the string with spaces at the start until the total length of the string is 20 which is "       Hello World"
str.padEnd(20, " ");// this pads the string with spaces at the end until the total length of the string is 20 which is "Hello World       " 


//Method Chaining

let name = "Khizer";
name.toUpperCase().split("").reverse().join(""); // this converts the string to uppercase, splits it into an array of characters, reverses the array and then joins it back into a string which is "REZIKH"


//While Loops

let usrnme = "";
while(usrnme === "")    {
        usrnme = window.prompt("Please enter your name:");
};

do { usrnme = window.prompt("Please enter your name:"); }
while(usrnme === ""); // this is a do while loop that will execute the code block at least once and then check the condition and if the condition is true it will execute the code block again and if the condition is false it will exit the loop

//For Loops

for(let i = 0; i < 5; i++)    {
    console.log(i);
}; // this is a for loop that will execute the code block 5 times and will print the value of i from 0 to 4 on the console



// Functions
function greet(name)    {
    console.log("Hello, " + name + "!");
}

greet("Khizer"); // this will call the greet function and pass "Khizer" as an argument which will print "Hello, Khizer!" on the console


// Variable Scope

function outerFunction()    {
    let outerVariable = "I am an outer variable";

    function innerFunction()    {
        let innerVariable = "I am an inner variable";
        console.log(outerVariable); // this will print "I am an outer variable"
        console.log(innerVariable); // this will print "I am an inner variable"
    }

    innerFunction();
}
outerFunction(); // this will call the outerFunction which will call the innerFunction and print the values of outerVariable and innerVariable on the console


//Arrays
let arr = [1, 2, 3, 4, 5];

arr.length; // this gives the length of the array which is 5
arr.push(6); // this adds 6 to the end of the array which is [1, 2, 3, 4, 5, 6]
arr.pop(); // this removes the last element of the array which is 6 and gives it back which is [1, 2, 3, 4, 5]
arr.shift(); // this removes the first element of the array which is 1 and gives it back which is [2, 3, 4, 5]
arr.unshift(0); // this adds 0 to the beginning of the array which is [0, 2, 3, 4, 5]
arr.indexOf(3); // this gives the index of the first occurrence of 3 which is 2
arr.lastIndexOf(3); // this gives the index of the last occurrence of 3 which is 2
arr.slice(1, 4); // this gives the subarray from index 1 to index 4 which is [2, 3, 4]
arr.splice(1, 2); // this removes 2 elements from index 1 which is [2, 3] and gives it back which is [0, 4, 5]
arr.join(", ");// this joins the elements of the array into a string with a separator which is "," in this case and gives "0, 4, 5"
arr.reverse(); // this reverses the order of the elements in the array which is [5, 4, 0]
arr.sort(); // this sorts the elements of the array in ascending order which is [0, 4, 5]
arr.sort((a, b) => b - a); // this sorts the elements of the array in descending order which is [5, 4, 0]
arr.includes(4); // this checks if the array includes 4 and returns true
arr.map(x => x * 2); // this creates a new array with the results of calling a function on every element in the array which is [0, 8, 10]
arr.filter(x => x > 2); // this creates a new array with all elements that pass the test implemented by the provided function which is [4, 5]
arr.reduce((acc, x) => acc + x, 0); // this applies a function against an accumulator and each element in the array to reduce it to a single value which is 9 for this array

// Spread Operator

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let combinedArr = [...arr1, ...arr2]; // this combines the two arrays into one array which is [1, 2, 3, 4, 5, 6]

// Rest Parameter
function sum(...numbers)    {
    return numbers.reduce((acc, x) => acc + x, 0); // this takes an indefinite number of arguments and sums them up using the reduce method which is 15 for sum(1, 2, 3, 4, 5)
}
sum(1, 2, 3, 4, 5); // this will call the sum function with 5 arguments and return 15

// Call Back Functions

function hello(callback)
{
    console.log("Hello, World!");
    callback();
}

function goodbye()
{
    console.log("Good bye, World!");
}

hello(goodbye); // this will call the hello function and pass the goodbye function as a callback which will print "Hello, World!" and then "Good bye, World!" on the console


//foreach loop

numbers = [1, 2, 3, 4, 5];  
numbers.forEach(num => console.log(num)); // this will call the forEach method on the numbers array and pass a callback function that takes each element of the array and prints it on the console


// .map() method

const numbs = [1, 2, 3, 4, 5];

function double(num)    {
    return num * 2;
}

const doublednumbs = numbs.map(double); // this will call the map method on the numbs array and pass the double function as a callback which will create a new array with the results of calling the double function on every element in the numbs array which is [2, 4, 6, 8, 10]


// .filter() method

let nmber = [1, 2, 3, 4, 5];

function isEven(num)    {
    return num % 2 === 0;
}

const evenNumbers = nmber.filter(isEven); // this will call the filter method on the nmber array and pass the isEven function as a callback which will create a new array with all elements that pass the test implemented by the isEven function


// .reduce() method

const prices = [10, 20, 30, 40, 50];

function sumPrices(acc, price)    {
    return acc + price;
}

const totalPrice = prices.reduce(sumPrices, 0); // this will call the reduce method on the prices array and pass the sumPrices function as a callback which will apply the sumPrices function against an accumulator and each element in the prices array to reduce it to a single value which is 150 for this array


// Arrow Functions

const add = (a, b) => a + b; // this is an arrow function that takes two parameters a and b and returns their sum which is 5 for add(2, 3)


// Objects

let person = { 
    name: "John Doe",
    age: 25,
    isStudent: true
};

// this is an object that has three properties name, age and isStudent with their respective values



// This keyword

let person1 = {
    name: "John Doe",
    age: 25,
    greet: function()    {
        console.log("Hello, my name is " + this.name + " and I am " + this.age + " years old.");
    }
};

// this is a keyword that refers to the current object that is executing the code block in which it is used. In this case, it refers to the person1 object and allows us to access its properties name and age within the greet method.


// Constructor Functions
function Person(name, age)    {
    this.name = name;
    this.age = age;
}

let person2 = new Person("Jane Doe", 30); // this will create a new object person2 using the Person constructor function and set its name property to "Jane Doe" and its age property to 30


// Classes

class Product {
    constructor(name, price)    {
        this.name = name;
        this.price = price;
    }
    displayproduct() {
        console.log(`product name: ${this.name}, price: ${this.price}`);
    }
}

let product1 = new Product("Laptop", 1000); // this will create a new object product1 using the Product class and set its name property to "Laptop" and its price property to 1000


// Static Methods

class MathUtils {
    static PI = 3.14159;
}

MathUtils.PI; // this will access the static property PI of the MathUtils class which is 3.14159


// Inheritance 

class Animal 
{
    alive = true;
    eat() {
        console.log("The animal is eating.");
    }
    sleep() {
        console.log("The animal is sleeping.");
    }
}

class rabit extends Animal
{
    name = "Rabit";
    jump() {
        console.log("The rabit is jumping.");
    }
}

let myRabit = new rabit();

myRabit.eat(); // this will call the eat method of the Animal class which is inherited by the rabit class and print "The animal is eating." on the console
myRabit.sleep();
myRabit.jump(); // this will call the jump method of the rabit class and print "The rabit is jumping." on the console


// Super Keyword

class vehicle 
{
    constructor(){}
}

class car extends vehicle
{
    constructor(make, model)    {
        super(); // this will call the constructor of the parent class vehicle
        this.make = make;
        this.model = model;
    }   
}


// Getters and Setters

class Rectangle {
    constructor(width, height)    {
        this.width = width;
        this.height = height;
    }

    set width(newWidth){
        if (newWidth > 0) {
            this.width = newWidth;
        } else {
            console.error("Width must be a positive number.");
        }
    }
    set length(newlength){
        if (newlength > 0) {
            this.length = newlength;
        } else {
            console.error("Length must be a positive number.");
        }
    }

    get width() {
        return this._width;
    }

    get length() {
        return this._length;
    }
}


// destructuring

// Swapping the values of 2 variables

var a = 2;
var b = 3;

[a , b] = [b , a];

// Swapping elements in an array

const colors = ['red' , 'green' , 'blue' , 'white']

[colors[0] , colors [2]] = [colors [2] , colors [0]];

// Extracting values from Objects

const object1 = 
{
    firstname = "khizer",
    lastname = "ahmed",
    age = 20,
    occupation = "student"
}

const {firstname , lastname, age, occupation} = object1;
// now we can use these values outside the object 

// Destructuring in function parameters , i will use the same object we made in example 4

function displayobject(firstname, lastname, age, occupation)
{
    console.log('first name : ' + firstname + 'last name : ' + lastname)
}

displayobject(object1);

// Assigning Array elements to Variables , using the same array we created earlier in example 2 (colors)

[firstcolor , secondcolor, thirdcolor] = colors; // now firstcolor = red , secondcolor = green and thirdcolor = blue



// Sort Method

let num = [1,6,3,7,2,1,4,87,10];

num.sort((a, b) => a - b); //custom sorting algorthim that solves the default JS issue of couting in lexicographic instead of Int

console.log(num);


// Date Objects

const date = new Date();

console.log(date);

// Closure Objects

function outer()
{
    let message = "hello";

    function inner()
    {
        console.log(message);
    }
    inner();
}

outer();

//TimeOut function

function greet()
{
    window.alert("Hello")
};

setTimeout(greet , 3000);
// this will send an alert message after 3 seconds or 3000 miliseconds saying hello



//ES6 Modules

//to have a module you need to make sure to include type = "module" in the src script of the HTML file
//using the ES6 modules you can import and export JS files
//in the file you are going to import your code from , you need to add export before the code, something like this:

export const name = "Khizer";

export function object2()
{
    console.log("Hello World");
}

//now to import it into your working file you can use Import with object destrcuturing, this is similar to C# Classes files, it will be something like this:

import {name , object2} from 'location of the file something like ./ name of the file if in the same folder';


//Error handling

// we can handle errors using Try Catch and finally methods

try{
    console.log(x); // x does not exist and it will throw and error and stop the program from completing
}
catch(error){
    console.error(error); // this will catch the errors that occour and print them to the console but this will let the program finish and not stop the program mid way 
}
finally{
    console.log("anything in the finally method always executes regardless of errors or not, it is mainly used to close endpoints and release files");
}

// Interacting with HTML (DOM Manipulation)

//Lets say i want to Display my age , my student status and my name on the webpage

let name = "John Doe";
let age = 25;
let isStudent = true;

// To display this information on the webpage we can use the document.write() method
// i will give an ID to the element where i want to display the name and then use the document.getElementById() method to get that element and then use the innerHTML property to set the value of that element to the name variable

document.getElementById("name").innerHTML = name;
 // you can also use textContent instead of innerHTML if you want to set the text content of the element instead of the HTML content
document.getElementById("age").textContent = age;
document.getElementById("isStudent").textContent = isStudent;
//Accepting User Input and Processing it
// There are 2 ways of accepting UserInput , 1 is from the Window prompt and the other is from the webpage

// 1 The Window prompt
let userName = window.prompt("Please enter your name:");
console.log("Hello, " + userName + "!");

// 2 From the webpage
let userInput = document.getElementById("userInput").onclick = function() { // this is an event listener that listens for a click event on the element with the ID of userInput
    let userName = document.getElementById("userName").value; // this gets the value of the input field with the ID of userName and assigns it to the variable userName
    console.log("Hello, " + userName + "!"); 
}

document.title = "my website"; // this will change the title of the webpage to my website

document.body.style.backgroundColor = "black"; // this will change the background color of the website to black

// Element selectors

document.getElementById(); // allows you to get an element by its ID
document.getElementsByClassName(); // allows you to get an Element by its Class
document.getElementsByTagName(); // allows you to get an Element by its tag name
document.querySelector(); // allowes you to get the first element or null
document.querySelectorAll(); // returns a node list for the selected element

// DOM Navigation

const element = document.getElementById("element");

element.firstElementChild; // this will get you the first element

element.lastElementChild; // this will get you the last element

element.nextElementSibling; // this will get you the next sibling element of the selected element

element.previousElementSibling; // this will get you the previous sibling element of the selected element

element.parentElement; // this will give you access to the parent element of the selected element

element.children; // this will give you access to all the child elements of the selected element

// Adding and changing HTML

const newh1 = document.createElement("h1");
//this will create a new element for h1 tag in the HTML file

newh1.textContent = "i like pizza";
newh1.id = "myh1";
mewh1.style.color = "tomato";
//this is how we can add attributes and properties to the element we created

document.getElementById("box1").append(newh1);
//this is how you add the new element to the HTML , if you want it come before you can always use prepend instead of append

document.body.insertBefore(newh1 , box2);
// this is another way of adding the element but it is if you want to add in between instead of within the element/class/div etc etc

document.getElementById(box1).removeChild(newh1);
//this is how you can remove an element from your HTML


//mouse events

//event listener

const mybox = document.getElementById(mybox);

function changecolor(event) //event is an object that is given to us by default by the browser which auto defines what the event keyword in the scope means
{
    event.target.style.backgroundColor = 'tomato';
}

mybox.addEventListener("click", changecolor);

mybox.addEventListener("mouseover" , event => 
    {
        event.target.style.backgroundColor = 'yellow';
    })

mybox.addEventListener("mouseout" , event => 
    {
        event.target.style.backgroundColor = 'green';
    })

//keyboard events

//Eventlistner

document.addEventListener("keydown", event=>
    {
        mybox.textContent = "hello everyone";
    })

// you can do the same thing for keyup

//Hide/Show HTML

const Mybttn = document.getElementById("mybttn");
const Myimg = document.getElementById("myimg");

Mybttn.addEventListener("click" , event => {
    if (Myimg.style.visibility === "hidden"){
        Myimg.style.visibility = "visible";
        Mybttn.textContent = "hide";
    }
    else{
        Myimg.style.visibility = "hidden"
        Mybttn.textcontent = "show";
    }

})

//Node Lists, used if you want to edit a collection of HTML (ID, CLASS or ELEMENTS) at the same time 

let buttons = document.querySelectorAll(".Mybuttons");

// ADD HTML/CSS PROPERTIRES USING NODE LISTS (DOCUMENT.QUERYSELECTORALL())

buttons.forEach(buttons => {
    button.style.backgroundColor = "green";
    button.textContent += "yes";
})

// CLICK EVENT LISTENER

buttons.forEach(button =>{
    button.addEventListener("click" , event => {
        event.target.style.backgroundColor = "tomato";
    })
} )

// MOUSE EVENT LISTNER

buttons.forEach(button => {
    button.addEventListener("mouseover" , event => {
        event.target.style.backgroundColor = "orange";
    })
})

// ADD AN ELEMENT

const newbutton = document.createElement("button");

newbutton.textContent = "button 5";
newbutton.classList = "Mybuttons";
document.body.appendChild(newbutton);

//REMOVE AN ELEMENT

buttons.array.forEach(button => {
    button.addEventListener("click", event => {
        event.target.remove();
    })
});



// ClassList , used to edit with css classes, you have .toggle(), .add(), .replace() and .append()

//Async JavaSript


// Promises , they work like "I promise this will happen" and let rest of the code run without causing delay
function walkdog(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const dogwalked = true;
            if (dogwalked = true){
                resolve("you walk the dog")}
            else{
                reject("you didnt walk the dog")
            }
        }
        , 3000)});
};

function cleankitchen(){
    return new Promise((resolve , reject)=>{setTimeout(() => {resolve = console.log("you cleaned the kitchen")}, 25000)})
};

function takethetrashout(){
    return new Promise((resolve, reject) => {setTimeout(() => {console.log("you took the trash out")}, 600)})
};

//function chaining to escape callback hell

walkdog().then(value => {console.log(value); return cleankitchen()})
         .then(value => {console.log(value); return takethetrashout()})
         .then(value => {console.log(value)})
         .catch(error => console.error(error))



// Async & Await
// instead of function chaining , you can use async if you want the functions to run and finish independently of eachother , also known as asyncronus

async function Dochores() {
    try {
        const walkdogresult = await walkdog();
        console.log(walkdogresult);
        const cleankitchenresult = await cleankitchen();
        console.log(cleankitchenresult);
        const takethetrashoutresult = await takethetrashout();
        console.log(takethetrashoutresult);

        console.log("you finsihed all the chores")
    }
    catch(error){
        console.error(error)
    }
}


// JSON Files , JSON.parse converts a Json string into a JS object and JSON.stringify does vise versa

// Fetch

fetch("URL", {method : "GET"})
     .then(response => {
        if(!response.ok)
        {
            throw new Error("this cant be fetched");
            
        }
        return response.json();
    }
     )
     .then(data => console.log(data))
     .catch(error => console.log(error));