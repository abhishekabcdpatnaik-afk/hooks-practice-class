// Write a function that finds the maximum value in an array of numbers using the reduce function.

function findMax(arr){

    let maxNum=arr.reduce(function(acc,cur){

        if(acc>cur){
            return acc;
        }else{
            return cur;
        }

    })

    return maxNum;

}

const myArr=[1,5,8,3];
const result=findMax(myArr);
console.log(result);