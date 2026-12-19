function addND(n1, n2, n3, n4) {
  console.log(`Addition - ${n1 + n2 + n3 + n4}`)
}
addND() //Nan
addND(10) // Nan
addND(10, 20) // Nan
addND(10, 20, 30) //Nan
addND(10, 20, 30, 40) //100
addND(10, 20, 30, 40, 50) // 100

console.log('ADD function with Default args')
// Default Argument Function
function add(n1 = 0, n2 = 0, n3 = 0, n4 = 0) {
  console.log(`Addition - ${n1 + n2 + n3 + n4}`)
}

add() // 0
add(10) // 10
add(10, 20) // 30
add(10, 20, 30) //60
add(10, 20, 30, 40) //100
add(10, 20, 30, 40, 50) // 100

// if the argumets are not passed while calling the function the deafult value
// will be considered
