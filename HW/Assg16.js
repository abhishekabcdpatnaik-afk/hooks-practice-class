// Implement a function that takes a variable number of arguments and returns the largest number using the rest parameter.

function largest(...whoIsMax){
    return Math.max(...whoIsMax)
}

const maxNumber = largest(1,2,3,4,2254,2,5335,2,5353,6,3433,234)
console.log(maxNumber)