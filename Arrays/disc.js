// Apply transformations and calculations to array elements, and filter elements based on a condition
 
//You have an array called productPrices with various product prices.
//Apply a 10% discount to all prices using the map method and store the results in a new array called discountedPrices.
//Use the filter method to create a new array called affordableProducts containing only products priced below $50
//Calculate the total cost of all items in the affordableProducts array using the reduce method.


let arr = [20, 55, 60, 80, 30];

// Apply 10% discount to each price
let discprice = arr.map(price => price - (price * 10 / 100));

console.log(discprice);

let product=arr.filter(score => score < 50)
console.log(product);

let add=arr.reduce((sum,marks)=> sum+marks,0)
console.log(add)
