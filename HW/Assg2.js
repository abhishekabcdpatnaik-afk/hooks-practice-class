// Implement a function that takes an array of numbers and returns a new array containing only the prime numbers using the filter function.

function primeNum(arr) {
    let prime = arr.filter((num) => {
      if (num <= 1) {
        return false;
      }
  
      for (let i = 2; i < num; i++) {
        if (num % i == 0) {
          return false;
        }
      }
      return true;
    });
  
    return prime;
  }
  
  const myArr = [8, 7, 9, 10, 17, 27];
  const result = primeNum(myArr);
  console.log(result);
  