function add(n1, n2) {
  console.log(`Addition - ${n1 + n2}`)
}

// Function alias
let myadd = add

add(10, 20)
myadd(11, 22)
