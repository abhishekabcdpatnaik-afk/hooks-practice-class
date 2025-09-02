// 1)Write a function that takes an array of numbers and returns a new array where each element is doubled.

// function hello(...item){
    
//     return item.map((item)=>{
//         return  item*2
//     })
// }

// console.log(hello(1,2,3,4,5))


// 2)Create a function that takes an array of numbers and returns a new array containing only the even numbers

// function getEvenNumbers(arr) {
//     return arr.filter(num => num % 2 === 0);
//   }
//   const numbers = [1, 2, 3, 4, 5, 6];
// const evens = getEvenNumbers(numbers);
// console.log(evens); 

// 3)Implement a function that calculates the sum of all the elements in an array using the reduce function.

// function sumArray(arr) {
//     return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
//   }
//   const numbers = [1, 2, 3, 4, 5];
//   const total = sumArray(numbers);
//   console.log(total);
    

// 4)Write a function that finds the maximum value in an array of numbers using the reduce function.

// function findMaxValue(arr) {
//     return arr.reduce((max, current) => (current > max ? current : max), arr[0]);
//   }
//   const numbers = [3, 7, 2, 9, 5];
//   const max = findMaxValue(numbers);
//   console.log(max); 
    
  
// 5)Implement a function that takes an array of numbers and returns a new array containing only the prime numbers using the filter function.

// function isPrime(num) {
//     if (num <= 1) return false;
//     if (num === 2) return true;
//     if (num % 2 === 0) return false;
    
//     for (let i = 3; i <= Math.sqrt(num); i += 2) {
//       if (num % i === 0) return false;
//     }
//     return true;
//   }
  
//   function filterPrimes(arr) {
//     return arr.filter(isPrime);
//   }
  
  
//   const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13];
//   const primeNumbers = filterPrimes(numbers);
//   console.log(primeNumbers); 
  
// 6)Create a function that takes an array of objects and sorts them based on a specified property using the sort function.

// function sortt(array, pro) {
//   return array.slice().sort((a, b) => b[pro] - a[pro]);

//   // array.slice().sort((a, b)=>
// }

// const people = [
//   { name: "abhi", age: 30 },
//   { name: "ankit", age: 25 },
//   { name: "sidharth", age: 35 },
//   { name: "sidharth", age: 40 },
// ];

// const sortedByAge = sortt(people, "age");

// console.log(sortedByAge);

// 7)Write a function that removes duplicate values from an array using the filter function.

// function removeDuplicates(arr) {
//       return arr.filter((value, index, self) => self.indexOf(value) === index);
//       // return arr.filter((value, index, self) => console.log(value));
//     }
    
//     const array = [1, 2, 2, 3, 4, 4, 5, 6, 6];
//     const p = removeDuplicates(array);
    
//     console.log(p);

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

// 11)Write a function that takes a variable number of arrays as arguments and returns a single array containing all the elements from the input arrays, using the rest parameter.

//  function hello(...item){
//         return item
//     }
    
//     console.log(hello(1,2,3,4,5,6,7))


// 12)Implement a function that takes a variable number of string arguments and returns an array containing only the strings with a length greater than a specified value using the rest

// function filterStringsByLength(minLength, ...strings) {
//     return strings.filter(str => str.length > minLength);
//   }

//   const result = filterStringsByLength(4, "apple", "banana", "grapes", "kiwi", "orange");

//   console.log(result);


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



let arrayOfObjects=[
    {
        name:"Abhi",
        hobby:"football",
        age:"40",
        capacity:8,
    },
    {
        name:"Rajesh",
        hobby:"cricket",
        age:"30",
        capacity:5,
    },
    {
        name:"Rahul",
        hobby:"basket ball",
        age:"20",
        capacity:9,
    },
    {
        name:"Aniket",
        hobby:"kho-kho",
        age:"50",
        capacity:4,
    },
];

let Update="Rajesh";
let updatedObjects=arrayOfObjects.map((obj)=>{
    if (obj.name === Update){
        return{
            ...obj,
            name:"Gautam",
            hobby:"updated hobby",
        };
    }
    return obj;
});
console.log(updatedObjects,"g");
console.log(arrayOfObjects,"d");