const arr1 = [] // array in JS
arr1.push(10)
arr1.push(20)
arr1.push(30)
arr1.push(40)

arr1[6] = 50

console.log(arr1)

// for (let i = 0; i < arr1.length; i++) {
//   console.log(arr1[i])
// }

for (let e of arr1) {
  console.log(e)
}
