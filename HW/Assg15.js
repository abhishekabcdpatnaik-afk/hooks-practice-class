//  Create a function that takes any number of arguments (numbers)


//  and calculates the average using the rest parameter.

function manyArgument(...argMany){
    console.log(argMany)
    let sum = 0;
    for(let i = 0 ; i < argMany.length; i++){
        sum += argMany[i]
    }
    let average = sum /  argMany.length
    return average
}


const average = manyArgument(2,2,3,4,4,664,45,6)
console.log(average);

