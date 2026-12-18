function f1(n1, n2) {
  console.log("Inside f1(n1,n2)")
}

f1(10, 20)
f1(10, 20, 30)
f1(10)
f1()

function f2(value) {
  console.log(`value - ${value} , type of value - ${typeof value}`)
}

f2(10)
f2(11.22)
f2("sunbeam")
f2("infotech", 20)
f2()
