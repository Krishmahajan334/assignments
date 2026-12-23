
// async fn -- fn whose execution make take longer time (may need to wait for some work)
//  if async fn waits, the calling program will not wait for its completion.

async function displayMessage() {

    console.log("displaying message...")

    // await operation -- block the current execution until the task is completed
    //  below line will wait for 5000 ms
    await new Promise(resolve => setTimeout(resolve, 5000)) // simulate time taking work
    console.log("displayed message...")
}

console.log("before displayMessage()...")
displayMessage()
console.log("after displayMessage()...")

// await statement should be written in async functions only.
