
// const promise1 = new Promise((resolve, reject) => {
//     reject('bad!');
// });

// promise1.then((v) => {
//   console.log(v);

// }).catch((v)=>console.log(v))


// const p1 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         reject("hy");
//         console.log("Promise 1 Fullfill");

//     }, 2000);
// });

// const p2 = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("by");
//         console.log("Promise 2 fulfilled");

//     }, 3000);
// });

// const p = Promise.any([p1, p2]);

// p.then((value) => {
//     console.log("Returned Promise");
//     console.log(value);
// })


// let success = false;

// function getUsers() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (!success) {
//         fetch(`https://api.github.com/users`)
//           .then((response) => response.json())
//           .then((users) => resolve(users))
//           .catch((error) => reject(error));
//       } else {
//         reject("Failed to get the user list");
//       }
//     }, 1000);
//   });
// }

// function onFulfilled(users) {
//   console.log(users);
// }

// function onRejected(error) {
//   console.log(error);
// }

// const promise = getUsers();
// console.log(promise);
// promise.then(onFulfilled).catch(onRejected);



// async function sum(num1,num2){
//   console.log("inside async function");
//   let total = await num1 + num2;
//   return total;    
// }

// console.log("program start");
// let total = sum(40,20);

// total.then((result) => console.log(result));
// total.catch((err) => console.log(err));



// async function pendingFun(){

//   let getData = new Promise((resolve,reject)=>{
//       setTimeout(()=>{
//           resolve("Data : Abhishek")
//       },3000)
//   })
       
//   return getData;
// }

// const myData = pendingFun()
// myData.then((data)=> console.log(data));



// +++++++++++++++ third pro++++++++++++++

const users = [
  {
    id: 1,
    name: 'Abhishek Patnaik',
    age: 30,
    occupation: 'Software Engineer'
  },
  {
    id: 2,
    name: 'Subham Singh',
    age: 25,
    occupation: 'Marketing Manager'
  },
  {
    id: 3,
    name: 'Gautam Gupta',
    age: 40,
    occupation: 'Sales Representative'
  }
];


async function dataFetch(){
  return users == undefined ? users : "Data not found"
}

let data1 = dataFetch()
data1.then((d)=> console.log(d));
data1.catch((e)=> console.log(e));