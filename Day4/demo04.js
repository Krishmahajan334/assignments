function f1(n1, n2) {
  console.log("Inside f1(n1,n2) with 2 parameters")
}

function f1(n1) {
  console.log("Inside f1(n1) with 1 parameter")
}

// JS does not support function overloading
//jo abhi last  same name se milega woh latest version hoga while interpreted 

f1(10)
f1(11, 22)
