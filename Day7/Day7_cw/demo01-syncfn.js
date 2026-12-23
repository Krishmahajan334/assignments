
// synchronous function -- calling program will wait until the fn is completed.
//  all JS fns are by default synchronous fns
function getMessage() {
    // if fn takes longer time, the calling program will wait longer.
    return "Hello, World!"
}

console.log("app start!") // 1
const msg = getMessage() // 2
console.log(msg) // 3
console.log("app end!") // 4
