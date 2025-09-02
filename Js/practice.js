// function hello(){
//     let a=12
//     console.log(a)
//     {
//         console.log(a)
//     }
// }

// hello()
// local scope: declared inside the scope
    

let a=12
function hello(){
    console.log(a)
    {
        console.log(a)
    }
}
console.log(a)