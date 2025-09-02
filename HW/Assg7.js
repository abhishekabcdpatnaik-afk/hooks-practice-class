// Write a JavaScript function that reverses a number.
// Example x = 32243;
// Expected Output : 34223

function reverseNumber(num) {
    let str = num.toString();
    let arr = [];
    for (let i = str.length - 1; i >= 0; i--) {
      arr.push(str[i]);
    }
  
    return Number(arr.join(""));
  }
  
  let number = 32243;
  
  console.log(reverseNumber(number));
  