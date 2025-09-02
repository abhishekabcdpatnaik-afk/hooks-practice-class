// Write a function that accepts any number of arguments and returns their sum using the rest parameter.


function sum(...itemsArr) {
    let sum = 0;
    for(let i = 0 ; i < itemsArr.length; i++){
        sum += itemsArr[i]
    }
    return sum ;
}

const totalsum =   sum(1,2,3,4,5,6,7,8,84,4)
console.log(totalsum);