const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9]

// display the even number from the array
//const arr2 = arr1.filter((e) => e % 2 == 0)
//console.log(arr2)

// arr1.filter((e) => e % 2 == 0).forEach((e) => console.log(e))

// display square of all numbers from the array
arr1.map((e) => e * e).forEach((e) => console.log(e))

// display all numbers from the array prefixed with JS
arr1.map((e) => "JS - " + e).forEach((e) => console.log(e))

// display square of all odd numbers
arr1
  .filter((e) => e % 2 != 0)
  .map((e) => e * e)
  .forEach((e) => console.log(e))
