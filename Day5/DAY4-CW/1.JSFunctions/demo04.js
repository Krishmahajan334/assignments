// Anonymous Functions
const mysub = function (n1, n2) {
  console.log(`substraction - ${n1 - n2}`)
}

// Arrow Functions
const mymul = (n1, n2) => {
  console.log(`multiplication - ${n1 * n2}`)
}

//  If only 1 parameter is passed to the arrow function using () is optional
// If their is only 1 statement inside the arrow function using {} is also optional

const mysqr = (n) => console.log(`Square - ${n * n}`)


mysub(10,8)
mymul(10,2)
mysqr(2)