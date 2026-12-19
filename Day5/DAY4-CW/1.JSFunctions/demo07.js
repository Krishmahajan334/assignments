function add(n1, n2) {
  return n1 + n2
}

function sub(n1, n2) {
  return n1 - n2
}

function mul(n1, n2) {
  return n1 * n2
}

function div(n1, n2) {
  return n1 / n2
}

// Higher order function 
function arithmeticExecuter(fn, n1, n2) {
  const res = fn(n1, n2)
  console.log(`Result - ${res}`)
}

// Callback Functions -> The functions that are passed as n argument to the
// higher order function are called as callback functions
arithmeticExecuter(add, 20, 10)
arithmeticExecuter(sub, 20, 10)
arithmeticExecuter(mul, 20, 10)
arithmeticExecuter(div, 20, 10)
