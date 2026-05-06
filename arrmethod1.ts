//array methonds
// 1. push()  2.pop() 3.shift() 4.unshift() 5.concat() 6.slice() 7.splice() 8. indexOf()  9.  includes() 10.. toString() 
let numbers = [1, 2, 3];

let fruits = ['apple', 'banana', 'mango'];

//push()-a: Adds one or more elements to the end of an array.

numbers.push(4,5);
console.log(numbers);
console.log("------------------------");
//pop()-Removes the last element from an array and returns it.

let num1=numbers.pop();
console.log("latest array list " ,numbers);
console.log("remove number from the array " ,num1);
console.log("------------------------");

// shift() - Removes the first element from an array and returns it
let fru1=fruits.shift();
console.log("latest  fruits array list " ,fruits);
console.log("remove fruits from the array " ,fru1);
console.log("------------------------");

//4.unshift() Adds one or more elements to the beginning of an array. let fru1=fruits.shift();
let fru2=fruits.unshift("gova")
console.log("latest  fruits array list " ,fruits);
console.log("remove fruits from the array " ,fru1);
console.log("------------------------");

//5.concat()Combines two or more arrays and returns a new array. 

let a= [1,4]
let b=[5,6]
let d=[7,8]

let c=a.concat(b)
console.log(c)
let e=d.concat(c)
console.log(e)
console.log("------------------------");

//6.slice() : Extracts a section of an array without modifying the original array. 
//Syntax: array.slice(startIndex, endIndex) endIndex should be grtet that index of the array [1,4-1]  (0,4 ) meant (0,1,2,3 )index it will print

let fruits1= ['apple', 'banana', 'mango',"pineapple"];


let fr1=fruits1.slice(0,2);

console.log("extracted from  list",fr1);
console.log("------------------------");


// 7.splice()

//Description: Adds or removes elements at any position in the array. 

let frt1= ['apple', 'banana', 'mango',"pineapple"];
let frt2=frt1.splice(1,2)
let frt3=frt1.splice(0,1,'test','mango')
console.log("Removed elements from the Array",frt2);
console.log("Removed elements from the Array frt3",frt3);
console.log("After removed ,updates elements from the Array",frt1);
console.log("------------------------");

//8. indexOf() 

let frt4=frt1.indexOf('pineapple');
console.log("Index of pineapple: ",frt4);
console.log("------------------------");

//9   includes()
//Description: Checks if an array contains a specific value. Returns true or false. 
//Syntax: array.includes(value, fromIndex?) 
let frt5=frt1.includes("test");
console.log(frt5)

//10 10. toString() 
//Description: Converts the array to a comma-separated string. 
// Syntax: array.toString() 

let frt6=frt1.toString()
console.log(frt6);