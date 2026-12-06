// Sample array for testing all three operations
const sampleArray = [4, 8, 2, 11, 6, 7, 10];

// 1. Regular function declaration: Find the maximum number in the array
function findMaximum(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return null;
  }

  let maxNumber = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > maxNumber) {
      maxNumber = arr[i];
    }
  }

  return maxNumber;
}

// 2. Arrow function: Calculate the sum of all elements in the array
const calculateSum = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0) {
    return 0;
  }

  let totalSum = 0;

  for (let i = 0; i < arr.length; i++) {
    totalSum += arr[i];
  }

  return totalSum;
};

// 3. Anonymous function expression: Count the number of odd numbers in the array
const countOddNumbers = function (arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    return 0;
  }

  let oddCount = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      oddCount++;
    }
  }

  return oddCount;
};

// Run all three operations on the sample array
const maxResult = findMaximum(sampleArray);
const sumResult = calculateSum(sampleArray);
const oddCountResult = countOddNumbers(sampleArray);

// Display results in the browser console
console.log("Ex Array:", sampleArray);
console.log("Maximum number:", maxResult);
console.log("Sum of all elements:", sumResult);
console.log("Count of odd numbers:", oddCountResult);

// Update the webpage if running in a browser environment
if (typeof document !== "undefined") {
  const arrayElement = document.getElementById("sample-array");
  const maxElement = document.getElementById("max-result");
  const sumElement = document.getElementById("sum-result");
  const oddElement = document.getElementById("odd-result");

  if (arrayElement) {
    arrayElement.textContent = "[" + sampleArray.join(", ") + "]";
  }
  if (maxElement) {
    maxElement.textContent = maxResult;
  }
  if (sumElement) {
    sumElement.textContent = sumResult;
  }
  if (oddElement) {
    oddElement.textContent = oddCountResult;
  }
}
