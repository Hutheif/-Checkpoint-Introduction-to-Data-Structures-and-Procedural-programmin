// -------------------------------
// Problem 1: Sum of distinct elements
// -------------------------------
function sumOfDistinct(arr1, arr2) {
  const combined = [...arr1, ...arr2];
  let distinct = [];

  for (let i = 0; i < combined.length; i++) {
    let count = 0;
    for (let j = 0; j < combined.length; j++) {
      if (combined[i] === combined[j]) {
        count++;
      }
    }
    if (count === 1) {
      distinct.push(combined[i]);
    }
  }

  return distinct.reduce((sum, val) => sum + val, 0);
}

// -------------------------------
// Problem 2: Dot product & Orthogonality
// -------------------------------
function dotProduct(v1, v2) {
  let result = 0;
  for (let i = 0; i < v1.length; i++) {
    result += v1[i] * v2[i];
  }
  return result;
}

function areOrthogonal(v1, v2) {
  return dotProduct(v1, v2) === 0;
}

// -------------------------------
// Testing the algorithms
// -------------------------------

// Problem 1 test
let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];
console.log("Sum of distinct elements:", sumOfDistinct(set1, set2)); // expected 13

// Problem 2 test
let v1 = [1, 2, -1];
let v2 = [2, -1, 0];
console.log("Dot product:", dotProduct(v1, v2)); // expected 0
console.log("Are orthogonal?:", areOrthogonal(v1, v2)); // expected true
