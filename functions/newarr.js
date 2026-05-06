//Write a function that takes two arrays and returns a new array that 
// contains only elements present in both arrays.

function test (arr1, arr2)

{
    let result=[]
    for (let i=0;i<arr1.length;i++)
    {
        if (arr2.includes(arr1[i]))
        {
            result.push(arr1[i])
        }
    }
    return result;
}

console.log (test ([20,30,40], [20,40,50]))