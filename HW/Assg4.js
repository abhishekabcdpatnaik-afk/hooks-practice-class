// Write a function that removes duplicate values from an array using the filter function.

function uniqueArr(arr) {
    let unique = arr.filter((value, index) => {
      return arr.indexOf(value) === index;
    });
    return unique;
  }
  
  const myArr=[5,6,7,8,6,8,9,10,5,8];
  const result=uniqueArr(myArr);
  console.log(result);
  
  