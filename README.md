# Arrays and Functions

## Project Objective

The objective of this project is to write JavaScript functions that receive an array as an argument and perform three operations:

1. Find the maximum number in the array.
2. Calculate the sum of all elements in the array.
3. Count the number of odd numbers in the array.

## Assignment Description

This project demonstrates how to pass an array into independent JavaScript functions, traverse the array using loops, and return the computed results. Each operation uses a different JavaScript function syntax, and all outputs are logged to the browser console using `console.log()` as well as displayed in a minimal webpage.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

## Project Folder Structure

```text
Task 15/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Explanation of Arrays

An array in JavaScript is an ordered list of values stored in a single variable. Each value in an array is called an element and is accessed by its zero-based index (`0`, `1`, `2`, and so on). For example, in `[4, 8, 2, 11, 6, 7, 10]`, `4` is at index `0` and `10` is at index `6`.

## Function Types Used

### 1. Regular Function Declaration

A regular function declaration uses the `function` keyword followed by a name and parameter list:

```javascript
function findMaximum(arr) {
  // logic
}
```

### 2. Arrow Function

An arrow function provides a shorter syntax using `=>` and is commonly assigned to a `const` variable:

```javascript
const calculateSum = (arr) => {
  // logic
};
```

### 3. Anonymous Function Expression

An anonymous function expression defines a function without a name and assigns it to a variable:

```javascript
const countOddNumbers = function (arr) {
  // logic
};
```

## Explanation of the Three Operations

1. **Find Maximum Number (`findMaximum`)**: Initializes `maxNumber` with the first element (`arr[0]`), loops through the remaining elements, and updates `maxNumber` whenever a larger number is found. Returns `null` if the array is empty.
2. **Calculate Sum of All Elements (`calculateSum`)**: Initializes `totalSum` to `0`, loops through every element in the array, and adds each element to `totalSum`.
3. **Count Odd Numbers (`countOddNumbers`)**: Initializes `oddCount` to `0`, loops through every element, checks `arr[i] % 2 !== 0` using the modulo operator (`%`), and increments `oddCount` for each odd number.

## Sample Array and Expected Output

**Sample Array:** `[4, 8, 2, 11, 6, 7, 10]`

**Expected Output:**

```text
Ex Array: [4, 8, 2, 11, 6, 7, 10]
Maximum number: 11
Sum of all elements: 48
Count of odd numbers: 2
```

## How to Run the Project

1. Open the project folder (`Task 15`).
2. Double-click `index.html` or open it in any web browser (such as Chrome, Edge, or Firefox).
3. The sample array and the calculated results will appear on the page.

## How to View Console Output

1. Open `index.html` in your web browser.
2. Open Developer Tools:
   - **Windows / Linux**: Press `F12` or `Ctrl + Shift + I` (or right-click on the page and select **Inspect**).
   - **macOS**: Press `Cmd + Option + I`.
3. Click the **Console** tab.
4. Refresh the page (`F5` or `Ctrl + R`) if needed to see the `console.log()` outputs.
