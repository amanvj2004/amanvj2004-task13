// function
function checkEvenOrOdd(number) {
    if (number % 2 === 0) {
        console.log("The number " + number + " is even.");
    } else {
        console.log("The number " + number + " is odd.");
    }
}

// input using a popup prompt
let userInput = prompt("Please enter a number to check:");


//(prompts always return text, so we wrap it in Number())
checkEvenOrOdd(Number(userInput));