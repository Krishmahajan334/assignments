function arithmeticExecuter(fn, n1, n2) {
  const res = fn(n1, n2)
  console.log(`Result - ${res}`)
}
console.log('Arithmetic executor')
arithmeticExecuter((n1, n2) => n1 + n2, 20, 10)
arithmeticExecuter((n1, n2) => n1 - n2, 20, 10)
arithmeticExecuter((n1, n2) => n1 * n2, 20, 10)
arithmeticExecuter((n1, n2) => n1 / n2, 20, 10)
