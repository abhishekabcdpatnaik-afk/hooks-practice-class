// Implement a function that takes a variable number of string arguments and returns an array containing only the strings with a length greater than a specified value using the rest


function cumstomeSliceFun(len,...strings){
    // console.log(strings)
    return strings.filter((w) => w.length > len)
}

let len = 5 ; 
const arrSlice = cumstomeSliceFun(len,'apple','sudipto','rahul','bottle','mouse','keybord')
console.log(arrSlice);