
// Beginner Projects (Basic Concepts)
// Number Analyzer

// An array of numbers
let numbers = [8, 10, 20, 5, 7];

// Assuming the first number is both the largest and smallest
let biggest = numbers[0];
let smallest = numbers[0];

//  Start the total sum at 0
let total = 0;

//  Using for loop through each number in the array
for (let i = 0; i < numbers.length; i++) {
  let currentNumber = numbers[i];  // get the current number

  // Adding current number to the total
  total = total + currentNumber;

  // Checking to see if this number is bigger than what we thought was the biggest
  if (currentNumber > biggest) {
    biggest = currentNumber;
  }

  // Checking to see if this number is smaller than what we thought was the smallest
  if (currentNumber < smallest) {
    smallest = currentNumber;
  }
}

// Calculating the average by dividing total by how many numbers
let average = total / numbers.length;

//  Show the results
console.log("Biggest number is:", biggest);
console.log("Smallest number is:", smallest);
console.log("Total sum is:", total);
console.log("Average is:", average);







// NUMBERSORT BOTH EVEN AND ODD

//  Starting  with an array of numbers
let numberSort = [2,3,5,6,4,7,9,11];

//  Creating two empty arrays to hold even and odd numbers
let evenNumbers = [];
let oddNumbers = [];

// Using for loop through the original numbers
for (let i = 0; i < numberSort.length; i++) {
  let currentNumber = numberSort[i];

  //  Checking to see if it is even or odd
  if (currentNumber % 2 === 0) {
    // If even, add to evenNumbers array
    evenNumbers.push(currentNumber);
  } else {
    // If odd, add to oddNumbers array
    oddNumbers.push(currentNumber);
  }
}

//  Showing the results in console
console.log("Even Numbers:", evenNumbers);
console.log("Odd Numbers:", oddNumbers);

// ...................................................................

// Multiplication  Multiplication Table Generator
// Asking  a user for any number
let number = prompt("Enter a number for the multiplication table:");

// Convert to a number type
number = Number(number);

// using for loop from 1 to 12
for (let i = 1; i <= 12; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}




// Intermediate Projects (Functions & Arrays)
// Shopping Cart System
let arrOfArrays = [[1,2,3,4],[5,6,7,8],[9,10,11,12]];
let value1 = arrOfArrays [2] [1];
console.log(value1);

// List of products
let productNames = ["Apple", "Orange", "Milk"];
let productPrices = [3, 2, 5];

// Empty cart
let cartNames = [];
let cartPrices = [];

// Adding an item to cart using function and for loop with return
function addToCart(productName) {
    for (let i = 0; i < productNames.length; i++) {
        if (productNames[i] === productName) {
            cartNames.push(productNames[i]);
            cartPrices.push(productPrices[i]);
            console.log(productName + " added to cart.");
            return;
        }
    }
    console.log("Product not found!");
    
}

// Calculating the  total price
function calculateTotal() {
    let total = 0;
    for (let i = 0; i < cartPrices.length; i++) {
        total += cartPrices[i];
    }
    console.log("Total Price: $" + total);
}

// Example usage
addToCart("Apple");
addToCart("Milk");
calculateTotal();



// Reversing an Array manually
function reverseArray(arr) {
    //  Creating an empty array to store reversed items
    let reversed = [];

    //  Starting from the last item and move backwards
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]); // add each item to the new array
    }

    //  Return the new reversed array
    return reversed;
}

// Test the function
let myArray = [2,4,6,8];
let result = reverseArray(myArray);

console.log(result); 


// FizzBuzz with Arrays
function fizzBuzz(n) {
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("FizzBuzz");
        } else if (i % 3 === 0) {
            console.log("Fizz");
        } else if (i % 5 === 0) {
            console.log("Buzz");
        } else {
            console.log(i);
        }
    }
}

// Run the function for numbers 1 to 10
fizzBuzz(10);



// Advanced Projects (Real-world Logic)
let scores = [55, 82, 74, 93, 88];
let highest = scores[0], lowest = scores[0], total1 = 0;

for (let score of scores) {
    if (score > highest) highest = score;
    if (score < lowest) lowest = score;
    total += score;
    console.log(score, "→", 
        score >= 90 ? "A" : 
        score >= 80 ? "B" : 
        score >= 70 ? "C" : "Fail");
}

console.log("Highest:", highest);
console.log("Lowest:", lowest);
console.log("Average:", total / scores.length);



// Word Counter
//  Our sentence
let sentence = "I am trying hard to learn JavaScript";

// Split sentence into words
let words = sentence.split(" ");

// Empty object to keep counts
let wordCount = {};

// using for loop through the words
for (let i = 0; i < words.length; i++) {
  let word = words[i];

  if (wordCount[word]) {
    wordCount[word] += 1; // add 1 if already there
  } else {
    wordCount[word] = 1;  // set to 1 if new word
  }
}

//  Show result
console.log(wordCount);




// ATM Machine Simulation
function atmMachine() {
    let balance = 1000; // starting balance in Ghana cedis
    let withdrawal;

    while (true) {
        withdrawal = Number(prompt(`Your balance is ₵${balance}. Enter withdrawal amount:`));

        if (withdrawal <= balance && withdrawal > 0) {
            balance -= withdrawal; // update balance
            alert(`✅ Withdrawal successful! New balance: ₵${balance}`);
            break; // stop loop after success
        } else {
            alert("❌ Not enough money or invalid amount! Try again.");
        }
    }
}

atmMachine();


// Simple Password Generator
function generatePassword(n) {
  //  Characters we can use
  let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  
  // Empty string to build password
  let password = "";

  // Loop n times
  for (let i = 0; i < n; i++) {
    // Pick random number between 0 and length of chars
    let randomIndex = Math.floor(Math.random() * chars.length);
    // Add the character at that random index to password
    password += chars[randomIndex];
  }

  //  Return password
  return password;
}

//  Generate password of length 8
console.log(generatePassword(8));



