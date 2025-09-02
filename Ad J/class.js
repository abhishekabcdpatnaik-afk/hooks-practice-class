// class Hello{
//     contructor(item){
//         this.name=item
//     }
// }
// let a= new Hello("nill")
// console.log(a)


// class Hello{
//     contructor(sum1,sum2){
//         this.sum=sum1+sum2;
//     }
// }
// let a= new Hello("8,9")
// console.log(a)


class numFilter {
    constructor(nums) {
        this.allnums = nums
    }

    filterNums() {
         const result = []
        for (let i = 0; i < this.allnums.length; i++) {
            if (this.allnums[i] > 30) {
                result.push(this.allnums[i])
            }            
        }
        return result
    }
}

const numArr = [10, 23, 42, 53, 24, 53, 63, 53, 47, 74]
const filtedArr = new numFilter(numArr)
console.log(filtedArr.filterNums());