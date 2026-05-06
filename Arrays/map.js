// Apply transformations and calculations to array elements, and filter elements based on a condition
 
//You have an array called productPrices with various product prices.
//Apply a 10% discount to all prices using the map method and store the results in a new array called discountedPrices.
//Use the filter method to create a new array called affordableProducts containing only products priced below $50
//Calculate the total cost of all items in the affordableProducts array using the reduce method.

let arr1 =[20,50,60,80,30]

let discprice = arr1.map(price =>(price(10 % 100)* arr1 ))
console.log (discprice)

let fil1= arr1.filter(pr1=>pr1<50)
console.log (fil1)

let sum1=arr1.reduce()