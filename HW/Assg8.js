// Write a JavaScript program to remove specified elements from the right of a given array of elements.

function removeFromRightSide(arr, element) {
    arr.splice(arr.lastIndexOf(element), 1);
    return arr;
  }
  
  const myArr = [10, 20, 30, 20, 50];
  console.log(removeFromRightSide(myArr, 20));
  