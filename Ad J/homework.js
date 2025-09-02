// var a=10;
// var a=12; // re-declaration and re-initialization possible
// console.log(a);

// let b=5;
// let b=10; // re-declaration not possible
// b=6;
// console.log(b);
// const c=20;
// const c=25; // re-declaration not possible
// c=25;// re-initialisation is not possible
// console.log(c);

// function hello(){
//     if(true){
//         let VarOne=5;
//         var varTwo=10;
//         const varThree=100;
//     }
    
//     console.log
// }

// hello();
// console.log(varTwo); // var not available after function scope

    
// sum all the numbers in array
// const myArr=[1,2,3,4,5,6,7,8,9,10];

// let sum=0;

// for(let i=0;i<myArr.length;i++){
//     sum+=myArr[i];
// }

// console.log(sum);

    

// find duplicate values
function findDuplicate(arr){
    let duplicate = arr.filter((value, index) => {
        return !(arr.indexOf(value) === index);
      });
      return duplicate;
}



const myArr=[5,10,5,12,15,12,4,6];
console.log(findDuplicate(myArr));