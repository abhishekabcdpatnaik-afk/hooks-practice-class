// function hello() {
//     let a = 12
//     console.log(a)
//     {
//         console.log(a)
//     }
// }

// hello()
// local scope: declared inside the scope




// let a = 12
// function hello() {

//         console.log(a)
//         {
//             console.log(a)
//         }
//     }
//     console.log(a)
//     hello()
// global scope:declared inside or outside the scope



// for(let i=0;i<=10;i++){
// console.log(i)
// }
// block scope:only access inside the block





// let a=[1,2,3,4]
// Array

// let a={
//     address:"malda",
//     name:"nill"
// }
// object

// function hello(){

// }
// name function


// let a=()=>{

// }
// arrow function


// for(let i=0;i<10;i++){
// console.log(i)
// }
// for loop


// Array
// let a=[1,2,3,4]

// Object
// let a={
// address:"Kolkata",
// name:"Abhi"
// }

// name function
// function hello(){

// }

// arrow function
// let a=()=>{

// }

// for loop
// for(let i=0;i<10;i++){
// console.log(i)
// }





// Array
// let a=[1,2,3,4]

// for loop
// for(let i=0;i<10;i++){
// console.log(i)
// }

// Object
// let a={
// address="Kolkata",
// name="Abhi"
// }

// Arrow function
// let a=()=>{

// }

// name function
// function hello(){

// }



// Array
// let a=[1,2,3,4]

// Object
// let a={
// name="Abhi",
// address="kolkata"
// }

// for loop
// for(let i=0;i<10;i++){

// }


// arrow function
// let a=()=>{

// }

// name function
// function hello(){

// }





// Array
// let a=[1,2,3,4]

// Object
// let a={
// name="Abhi",
// address="Kolkata"
// }

// for loop
// for(let i=0;i<10;i++){

// }

// arrow function
// let a=()=>{

// }

// name function
// function hello(){

// }




// let a=[1,2,3,4]
// let b=a.push(7)
// console.log(a)


// let a=[2,3,4,5]
// let b=a.pop(8)
// console.log(a)

// let a=[1,2,3,4]
// let b=a.pop(5)
// console.log(a)

// let a=[4,5,6,7]
// let b=a.push(8)
// console.log(a)


// let a=[5,6,7,8]
// let b=a.push(9)
// console.log(a)

// let a=[1,2,3,4]
// let b=a.shift(5)
// console.log(a)

// let a=[1,2,3,4]
// let b=a.unshift(8)
// console.log(a)


// let a=[1,2,3,4,5,6,7,8,9,10]
// for(let i=0;i<10;i++){
//     console.log(i)
// }

// let a=[1,2,3,4,5,6,7,8,9,10]
// for(let i=10;i>0;i--){
//     console.log(i)
// }


// let a=[1,2,3,4]
// let b=a.slice(1,3)
// let c=a.slice(2,4)
// console.log(b)

// console.log(c)

// let a=[1,2,3,4,5,6,7,8,9,10]
// let b=a.slice(0,2)
// let c=a.slice(1,3)
// let d=a.slice(2,4)
// let e=a.slice(3,5)
// let f=a.slice(4,6)
// console.log(b)
// console.log(c)
// console.log(d)
// console.log(e)
// console.log(f)

// let a=[1,2,3,4,5,6,7,8,9,10]
// let b=a.slice(0,2)
// let c=a.slice(2,4)
// let d=a.slice(4,6)
// let e=a.slice(6,8)
// let f=a.slice(8,10)
// console.log(b)
// console.log(c)
// console.log(d)
// console.log(e)
// console.log(f)


// let a=[1,2,3,4,5,6,7]
// let b=a.splice(0,2,"p")

// console.log(a)


// let a=[1,2,3,4,5,6,7]
// let b=a.splice(2,2,"p")

// console.log(a)


// let a=[1,2,3,4,5,6,7]
// let b=a.splice(2,0,"p")

// console.log(a)

// let a = [1, 2, 3, 4, 5, 6, 7]
// let b = a.splice(2, 3)

// console.log(a)


// let a = [1,2,3,4,5,6,7,8,9,10]
// let b=a.splice(0,2,"P")
// console.log(a)

// let a = [1,2,3,4,5,6,7,8,9,10]
// let b=a.splice(2,3,)
// console.log(a)

// let a = [1,2,3,4,5,6,7,8,9,10]
// let b=a.splice(2,3,"A")
// console.log(a)

// let a = [1,2,3,4,5,6,7,8,9,10]
// let b=a.splice(5,6,8,"A")
// console.log(a)

// let a = [1,2,3,4,5,6,7,8,9,10]
// let b=a.splice(2,3,5,6,7,10)
// console.log(a)

// let a = [1,2,3,4,5,6,7,8,9,10]
// let b=a.splice(4,5,7,8,9,)
// console.log(a)


// function hello(...item){
// return item.map((item1)=>item1*2)
// }

// console.log(hello(1,2,3,4,5,6,7))

// function hello(...item){
//     return item.map((item2)=>item2*2)

//     }
//     console.log(hello(1,2,3,4,5,6,7,8))


// function hello(...item){
//     return item.map((item3)=>item3*6)
// }
// console.log(hello(2,3,4,5))

// function hello(...item){
//     return item.map((item5)=>item5+2)

// }
// console.log(hello(2,3,4,5))


// function hello(...item){
//     return item.map((item2)=>item2-4)
// }
// console.log(hello(2,3,4,5))


// function hello(...item){
//     return item.map((item2)=>item2%4)
// }
// console.log(hello(2,3,4,5))


// function Value(arr) {
//     const maxValue = arr.reduce((max, currentValue) => (currentValue > max ? currentValue : max), arr[0]);

//     return maxValue;
//   }

//   const array = [2, 3, 6, 5];
//   const maxNumber = Value(array);

//   console.log(maxNumber);


// function value(arr){
//     const maxvalue = arr.reduce((max, currentvalue) => (currentvalue < max ? currentvalue : max), arr[0]);
//     return maxvalue;
// }
// const array = [2,3,4,5];
// const maxNumber = value(array);
// console.log(maxNumber);


// function value(arr){
//     const maxValue = arr.reduce((max, currentvalue ) => (currentvalue < max ? currentvalue : max), arr[0]);
//     return value;
// }
// const array = [2,3,4,5];
// const maxNumber = value(array);
// console.log(maxNumber);


// let a= [1,2,3,4,5,6,7,8,9,10]
// let b=a.splice(2,2,"l")
// console.log(a)


// function findBiggestWord(input) {
//     const words = input.split(/\s+/);
//     let biggestWord = "";
  
//     for (let word of words) {
//       if (word.length > biggestWord.length) {
//         biggestWord = word;
//       }
//     }
  
//     return biggestWord;
//   }
  
//   const inputString = "Web development class";
//   const biggestWord = findBiggestWord(inputString);
//   console.log("The biggest word is:", biggestWord);
  


// 6)Create a function that takes an array of objects and sorts them based on a specified property using the sort function.


// function sortt(array, pro) {
//   return array.slice().sort((a, b) => b[pro] - a[pro]);

//   // array.slice().sort((a, b)=>
// }

// const people = [
//   { name: "nill", age: 30 },
//   { name: "jhon", age: 25 },
//   { name: "barsha", age: 35 },
//   { name: "barsha", age: 40 },
// ];

// const sortedByAge = sortt(people, "age");

// console.log(sortedByAge);


// 7)Write a function that removes duplicate values from an array using the filter function.

// function removeDuplicates(arr) {
//   return arr.filter((value, index, self) => self.indexOf(value) === index);
//   // return arr.filter((value, index, self) => console.log(value));
// }

// const array = [1, 2, 2, 3, 4, 4, 5, 6, 6];
// const p = removeDuplicates(array);

// console.log(p);
    

// 8)Write a function that accepts any number of arguments and returns their sum using the rest parameter.

// function hello(...item){
  

//   return item.map((item)=>item+2)
// }

// console.log(hello(1,2,3,4,5))



// 9)Create a function that takes any number of arguments (numbers)

//  and calculates the average using the rest parameter.

// function calculateAverage(...numbers){
//     if (numbers .length ===0){
//         return 0;
//     }
//     const sum = numbers.reduce((acc, curr) => acc + curr, 0);
//     return sum / numbers. length;
  
// }
// console.log(calculateAverage(1,2,3,4));



// 10)Implement a function that takes a variable number of arguments and returns the largest number using the rest parameter.

// function findLargest(...numbers){
//     return Math.max(...numbers);
// }
// console.log(findLargest(5,10,2,8));




// function hello(){
//     let a =12
//     console.log(a)
//     {
//         console.log(a)
//     }
// }

// hello()
// local scope: declared inside the scope


// let a =12
// function hello(){
//     console.log(a)
//     {
//         console.log(a)
//     }

    
// }
// console.log(a)
// hello()
// global scope: declared inside or outside the scope



// for(let i=0;i<=10;i++){
//     console.log
// }
// block scope: only access inside the block



// function hello(...item){
//     return item.map((item1)=>item1*2)
// }
// console.log(hello(1,2,3,4,5,6))

// function hello(...item){
//     return item.map((item5)=>item5+4)
// }
// console.log(hello(2,3,4,5))


// function hello(...item){
//     return item.map((item3)=>item3%5)
// }
// console.log(hello(4,5,6,7))


// function hello(...item){
//     return item.map((item2)=>item2-2)
// }
// console.log(hello(2,3,4,5))


// function findBiggestWord(input){
//     const words = input.split(/\s+/);
//     let biggestWord = "";

//     for(let word of words){
//         if(word.length > biggestWord.length){
//             biggestWord=word;
//         }
//     }
//     return biggestWord;
// }

// const inputString = "Web development class";
// const biggestWord = findBiggestWord(inputString);
// console.log("The biggest word is:", biggestWord);




// 13)Edit in array of object  property without changing original array of object.

// let arrayOfObjects = [
//     {
//       color: "purple",
//       type: "minivan",
//       registration: new Date("2017-01-03"),
//       capacity: 7,
//     },
//     {
//       color: "red",
//       type: "station wagon",
//       registration: new Date("2018-03-03"),
//       capacity: 5,
//     },
//     {
//       color: "green",
//       type: "station",
//       registration: new Date("2018-03-03"),
//       capacity: 5,
//     },
//     {
//       color: "blue",
//       type: "wagon",
//       registration: new Date("2018-03-03"),
//       capacity: 5,
//     },
//   ];
  
//   let Update = "red";
  
//   let updatedObjects = arrayOfObjects.map((obj) => {
//     if (obj.color === Update) {
//       return {
//         ...obj,
//         color: "Safron",
//         type: "updated type",
//       };
//     }
//     return obj;
//   });
  
//   // console.log(updatedObjects,"j");
//   console.log(arrayOfObjects, "k");






// let arrayOfObjects =[
//     {
//         name:"Abhishek",
//         hobby:"cricket",
//         age:"24",
//         height:6,
        

//     },
//     {
//         name:"Subham",
//         hobby:"football",
//         age:"22",
//         height:5,
//     },
//     {
//         name:"Ankit",
//         hobby:"kho-kho",
//         age:"34",
//         height:7,
//     },
//     {
//         name:"Ankush",
//         hobby:"batminton",
//         age:"40",
//         height:4,
//     },
// ];

// let Update= "Ankit";
// let updatedObjects= arrayOfObjects.map((obj)=>{
//     if (obj.name === Update){
//         return{
//             ...obj,
//             name:"Gaurav",
//             hobby:"updated hobby",
//         };
//     }
//     return obj;
// }) ;
// // console.log(updatedObjects,"b");
// console.log(updatedObjects,"u");



// 11)Write a function that takes a variable number of arrays as arguments and returns a single array containing all the elements from the input arrays, using the rest parameter.

// function hello(...item){
//     return item
// }

// console.log(hello(1,2,3,4,5,6,7))


// 12)Implement a function that takes a variable number of string arguments and returns an array containing only the strings with a length greater than a specified value using the rest

// function filterStringsByLength(minLength, ...strings) {
//     return strings.filter(str => str.length > minLength);
//   }

//   const result = filterStringsByLength(4, "apple", "banana", "grapes", "kiwi", "orange");

//   console.log(result);



// function findBiggestWord(input){
//     const words = input.split(/\s+/);
//     let biggestWord="";

//     for (let word of words){
//         if(word.length>biggestWord.length){
//             biggestWord=word;
//         }
//     }
//     return biggestWord;
// }

// const inputString="web development class";
// const biggestWord=findBiggestWord(inputString);
// console.log("The biggest word is:", biggestWord);


// Write a JavaScript function that returns a string that has letters in alphabetical order.
// Example string : 'webmaster'
// Expected Output : 'abeemrstw'


// let a="webmaster"

// let b=a.split("").sort((a,b)=>a.localeCompare(b)).join("")

// console.log(b)


// Write a JavaScript program to find the most frequent item in an array.
// Sample array : var arr1=[3, 'a', 'a', 'a', 2, 3, 'a', 3, 'a', 2, 4, 9, 3];
// Sample Output : a ( 5 times )


var arr1 = [3, 'a', 'a', 'a', 2, 3, 'a', 3, 'a', 2, 4, 9, 3];

function findMostFrequent(arr) {
  let frequency = {};
  let maxCount = 0;
  let mostFrequentItem;

  for (let i = 0; i < arr.length; i++) {
    let item = arr[i];
    frequency[item] = (frequency[item] || 0) + 1;

    if (frequency[item] > maxCount) {
      maxCount = frequency[item];
      mostFrequentItem = item;
    }
  }

  console.log(`${mostFrequentItem} ( ${maxCount} times )`);
}

findMostFrequent(arr1);
