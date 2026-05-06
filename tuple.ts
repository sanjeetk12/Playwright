//Tuple – A Special Type of Array
//A tuple is a fixed-length array where each element has a specific type.
// It helps in storing multiple fields of different data types together

let person: [string, number] = ["Alice", 25];
console.log(person [0]);
console.log(person [1]);
console.log("------------------------------");


//tuples with multiple values

let person1:[string,number,boolean,number,string,number]=["day1",1,true,2,"day3",4]

for(let i=0;i<person1.length;i++)
{
    console.log (person1[i])

}
console.log("------------------------------");
//Using for...in loop (indexes)

for (let i in person1)
{
    console.log(person1[i])
}
console.log("------------------------------");
//Using for...of loop (values)

for (let i of person)

    {
    console.log(i)
}
console.log("------------------------------");

//Array of tuples

let surname :[string,number] []=[ ["stage",10],["stage2",20],["stage",30]]
console.log(surname [0]);

console.log("------------------------------");

let res1=surname[1];
console.log(res1[0]);
console.log(res1[1]);