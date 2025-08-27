// script.js


// Variables and Conditionals
function checkAge() {
let age = 18; // You can change this value to test different outcomes
let result;

if (age >= 18) {
    result = "You are an adult.";
}
else {
    result = "You are a minor.";
}
document.getElementById("ageResult").innerText = result; // Display the result in the HTML
}

// --- Part 2: Functions ---
function calculateTotal() {
  function addPrices(price1, price2) {
    return price1 + price2;
  }

  let total = addPrices(100, 250); // example prices
  document.getElementById("totalResult").innerText =
    "The total is: " + total; // Display the total in the HTML
}

// --- Part 3: DOM Manipulation ---
function changeHeading() {
  document.getElementById("mainheading").innerText = // changed from mainHeading to mainheading for distiction with the other one
    "🎉 The heading has been changed!"; 
}

function addNewItem() { // my second function for DOM manipulation for creating a list without having to use HTML
  let list = document.getElementById("dynamicList");
  let newItem = document.createElement("li");
  newItem.textContent = "✨ New List Item";
  list.appendChild(newItem);
}


function Change() {
    document.getElementById("mainHeading").innerText = "🎉 Wow! I actaually Managed to write in Javascript"; 
    
}
 
// --- Part 4: Arrays and Loops ---
function listFruits() { //
  let fruits = ["🍎 Apple", "🍌 Banana", "🍇 Grapes", "🍍 Pineapple"];
  let list = document.getElementById("fruitList");

  // clear list before adding
  list.innerHTML = "";

  for (let i = 0; i < fruits.length; i++) {
    let li = document.createElement("li");
    li.textContent = fruits[i];
    list.appendChild(li); // Append each fruit as a list item
  }
}
