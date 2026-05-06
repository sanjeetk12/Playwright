
//Write a function that reverses a given string and returns it.


function revstr(name){

   let rev =""
     
   for (let i=name.length-1; i>=0;i--)
   {
    rev =rev+name.charAt(i)
   }
    
   return rev

}

console.log (revstr("mandam"))
 