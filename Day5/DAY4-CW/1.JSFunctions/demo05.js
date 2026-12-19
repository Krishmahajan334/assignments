// Higher Order functions
// A function that accepts another function in to its parameter
// OR
// a function that returns an function is called as higher order function

function higherOrderFunction(fn) {
  fn()
}

function f1() {
  console.log("Inside f1")
}

function f2() {
  console.log("Inside f2")
}

function f3() {
  console.log("Inside f3")
}

higherOrderFunction(f1)
higherOrderFunction(f2)
higherOrderFunction(f3)
