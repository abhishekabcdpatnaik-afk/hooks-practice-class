// Using filter

const dublicateArr = [1,2,3,4,5,6,7,2,4,5,10,12,11,5,7,15]

const removeByFillter = dublicateArr.filter((num,index)=> dublicateArr.indexOf(num) === index);

console.log(removeByFillter);


// Using for loop

const removeByFor = []

for (let i = 0; i < dublicateArr.length; i++) {
    
    if (dublicateArr.indexOf(dublicateArr[i]) === i) {
        removeByFor.push(dublicateArr[i]) 
    }    
}

console.log(removeByFor);



// Using reduce method 
const uniqueArr = dublicateArr.reduce((acc, curr) => {
    if (!acc.includes(curr)) {
      acc.push(curr);
    }
    return acc;
  }, []);
  
  console.log(uniqueArr);



  // reset the words in asending order

const simpleStr = 'I am a good boy'

const inAsending = simpleStr.split(' ').map((word) => word.toLowerCase()).sort().join(' ')
console.log(inAsending)

