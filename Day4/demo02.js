let n1
// Template String
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // undefined

n1 = 10
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // number

n1 = "sunbeam"
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // string

n1 = true
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // boolean

n1 = null
console.log(`value of n1 - ${n1}, typeof n1 - ${typeof n1}`) // object

console.log(`Division - ${10 / 0}`) // Infinity
console.log(`Multiplication - ${10 * "sunbeam"}`) // NaN
