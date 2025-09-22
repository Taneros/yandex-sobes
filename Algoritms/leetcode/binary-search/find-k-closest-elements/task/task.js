/**
 * Find K Closest Elements
 * 
 * Given a sorted integer array arr, two integers k and x, return the k closest integers to x in the array.
 * The result should also be sorted in ascending order.
 * An integer a is closer to x than an integer b if:
 * |a - x| < |b - x|, or
 * |a - x| == |b - x| and a < b
 * 
 * Examples:
 * Example 1:
 * Input: arr = [1,2,3,4,5], k = 4, x = 3
 * Output: [1,2,3,4]
 * 
 * Example 2:
 * Input: arr = [1,2,3,4,5], k = 4, x = -1
 * Output: [1,2,3,4]
 * 
 * Constraints:
 * 1 <= k <= arr.length
 * 1 <= arr.length <= 10^4
 * arr is sorted in ascending order.
 * -10^4 <= arr[i], x <= 10^4
 */

/**
 * @param {number[]} arr
 * @param {number} k
 * @param {number} x
 * @return {number[]}
 */
var findClosestElements = function(arr, k, x) {
    const n = arr.length

    // Init binary search boundaries
    // 'high' is the last *possible* starting index for a k-length window
    let low = 0
    let high = n - k

    // binary search for the optimal starting index 'low'
    while(low < high) {
      const mid = low + Math.floor((high - low) / 2)

      //Compare the element at the end of the mid window (arr[mid + k])
      // to the element at the start of the next potential window (arr[mid + k])

      if(x - arr[mid] > arr[mid + k] - x)
        low = mid + 1;
      else
        high = mid;
    }

    return arr.slice(low, low + k)
};


// /**
//  * @param {number[]} arr
//  * @param {number} k
//  * @param {number} x
//  * @return {number[]}
//  */
// var findClosestElements = function(arr, k, x) {
//     // Your implementation here
// };

// Test cases for verification
console.log("Testing basic cases...");

// Test case 1: x is in the middle of the array
const result1 = findClosestElements([1,2,3,4,5], 4, 3);
const expected1 = [1,2,3,4];
console.log("Result:", result1);
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic test case 1 failed");
console.log("Basic test case 1 passed!");

// Test case 2: x is before the array
const result2 = findClosestElements([1,2,3,4,5], 4, -1);
const expected2 = [1,2,3,4];
console.log("Result:", result2);
console.assert(JSON.stringify(result2) === JSON.stringify(expected2), "Basic test case 2 failed");
console.log("Basic test case 2 passed!");

// Test case 3: x is after the array
const result3 = findClosestElements([1,2,3,4,5], 3, 6);
const expected3 = [3,4,5];
console.log("Result:", result3);
console.assert(JSON.stringify(result3) === JSON.stringify(expected3), "Basic test case 3 failed");
console.log("Basic test case 3 passed!");

// Test case 4: k equals array length
const result4 = findClosestElements([1,2,3,4,5], 5, 3);
const expected4 = [1,2,3,4,5];
console.log("Result:", result4);
console.assert(JSON.stringify(result4) === JSON.stringify(expected4), "Edge case 1 failed");
console.log("Edge case 1 passed!");

// Test case 5: Single element array
const result5 = findClosestElements([1], 1, 1);
const expected5 = [1];
console.log("Result:", result5);
console.assert(JSON.stringify(result5) === JSON.stringify(expected5), "Edge case 2 failed");
console.log("Edge case 2 passed!");

console.log("All test cases completed! Review your implementation and optimize if needed.");