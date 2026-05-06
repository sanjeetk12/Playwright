const prompt= require('prompt-sync')()
let num = prompt("Enter number:")

if(num>0)
{
    console.log("number is positive:   " + num)
}
else if(num < 0)
{
  console.log("number is negative:  " + num)

  }
else if(num == 0)
{
  console.log("number is zero:  " + num)

}