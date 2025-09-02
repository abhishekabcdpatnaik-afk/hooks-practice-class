// Write a function that takes a string as input and returns the reverse of the string

function reverseString(str){
    
    let arr=[];
   for(let i=str.length-1;i>=0;i--){
        arr.push(str[i]);

   }

   return arr.join("");


}

console.log(reverseString("anil"));
