//Check if the Numbers Have Same Last Digit

const prompt= require('prompt-sync')();

const num1=prompt("Enter number   :  ");
const num2=prompt("Enter number   :  ");

if (num1 %10 == num2 %10)
{
    console.log ("last digit are same ")
}

else
{
     console.log ("last digit are not same ")
}