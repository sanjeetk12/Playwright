//Create an array called expenses that contains at least 5 different expense amounts.
//Calculate the total expenses by summing all the elements of the array.
//Find the highest and lowest individual expenses within the array.

let arr1 =[20,50,60,80,30]
let lowarr1=arr1[0]
let higarr1=arr1[0]

let total =arr1.reduce((sum,arr1)=>sum+arr1,0)
console.log("sum of numbers :" + total);

for (let i=0; i<arr1.length;i++){

    if(arr1[i]<lowarr1)

        {
            lowarr1=arr1[i]
        }

    else if (arr1[i] > higarr1) 
    {
        higarr1=arr1[i]
    }

}
console.log ("highestnumber  :"  + higarr1);
console.log ("lowestnumber   :"  + lowarr1);
