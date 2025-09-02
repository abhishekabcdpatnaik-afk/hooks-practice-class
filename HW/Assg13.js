// Write a JavaScript function that takes an array of numbers and finds the second lowest and second greatest numbers, respectively.
// Sample array : [1,2,3,4,5]
// Expected Output : 2,4


const numsArr = [11,22,42,53,14,31,53,25,63,25,73]

const result = numsArr.sort((a,b) => a-b )
const secondLow = result[1]
const secondHigh = result[result.length - 2]
console.log(secondLow,secondHigh);



