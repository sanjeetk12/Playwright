//Approach 1: Array Literal

let names:string[]=[] ;//declartion
names[0]="day1";
names[1]="day2";
console.log(names);

let names1:string[]=["day3","day4"]
console.log(names1)

//Approach 2: using the genic Array<T> type
let empNames: Array<string>= ["john","smith"]
let empid:Array<number>=[101,102,104]
let data:Array<string | number> =["john1",1]
let mixeddata:Array<any>=["john2",2,true,null]

//For loop -iteration using tradition for loop

for(let i=0;i<empNames.length;i++)
{
    console.log(empNames[i])
}

//Using for...in loop (indexes)

for(let i in empid)
{
    console.log(empid[i])
}

//Using for...of loop (values)

for (let i of data)
{
    console.log(i)// // 'i' represents actual array values
}


//Passing an Array to a Function

//Example: Searching for an Element in an Array

function search(ele:number,arr:number[]):boolean

{
   for(let i=0;i<arr.length-1;i++)
   {
     if (arr[i]===ele){
        return true
     }
    
   }
    return false
}

let arr:number []=[20,10,30,40]
console.log (search(20,arr));
console.log (search(50,arr));
