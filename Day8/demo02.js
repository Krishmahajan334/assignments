function add(a, b) {
    // string template/interpolation
    console.log(`a + b = ${a + b}`)
}
const op1 = add // function alias
op1(22, 7)

// anonymous function
const op2 = function(a, b) {
    console.log(`a - b = ${a - b}`)
}
op2(22, 7)

// lambda expression -- multiline
const op3 = (a, b) => {
    const res = a * b
    console.log(`a * b = ${res}`)
}
op3(22, 7)

// lambda expression -- oneliner
const op4 = (a, b) => console.log(`a / b = ${a / b}`)
op4(22, 7)

// higher order function -- fn as arg to fn
function doOperation(a, b, op) {
    op(a, b)
}
doOperation(22, 7, (x,y) => console.log(`a % b = ${x % y}`))
console.log("................................")

// callback fn -- typically defined by developer and called by system
countries = ["India", "USA", "Egypt", "Bhutan", "Lanka"]
countries.forEach((name) => console.log(name))
console.log("................................")

capCountries = countries.map((name) => name.toUpperCase())
capCountries.forEach((name) => console.log(name))
console.log("................................")
