/**
 * Sort an Array (Merge Sort)
 * 
 * Given an array of integers nums, sort the array in ascending order and return it.
 * You must solve the problem without using any built-in functions in O(nlog(n)) time complexity 
 * and with the smallest space complexity possible.
 * 
 * Examples:
 * Input: nums = [5,2,3,1]
 * Output: [1,2,3,5]
 * 
 * Input: nums = [5,1,1,2,0,0]
 * Output: [0,0,1,1,2,5]
 * 
 * Constraints:
 * 1 <= nums.length <= 5 * 10^4
 * -5 * 10^4 <= nums[i] <= 5 * 10^4
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function(nums) {
    // Your implementation here
};

// Test cases for verification
console.log("Testing basic cases...");
const result1 = sortArray([5, 2, 3, 1]);
const expected1 = [1, 2, 3, 5];
console.log("Result:", result1);
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic test case 1 failed");
console.log("Basic test case 1 passed!");

const result2 = sortArray([5, 1, 1, 2, 0, 0]);
const expected2 = [0, 0, 1, 1, 2, 5];
console.log("Result:", result2);
console.assert(JSON.stringify(result2) === JSON.stringify(expected2), "Basic test case 2 failed");
console.log("Basic test case 2 passed!");

console.log("Testing edge cases...");
const result3 = sortArray([]);
const expected3 = [];
console.log("Result:", result3);
console.assert(JSON.stringify(result3) === JSON.stringify(expected3), "Edge case 1 failed");
console.log("Edge case 1 passed!");

const result4 = sortArray([1]);
const expected4 = [1];
console.log("Result:", result4);
console.assert(JSON.stringify(result4) === JSON.stringify(expected4), "Edge case 2 failed");
console.log("Edge case 2 passed!");

// Additional test cases
console.log("Testing additional cases...");
const result5 = sortArray([3, 2, 4, 1, 6, 5]);
const expected5 = [1, 2, 3, 4, 5, 6];
console.log("Result:", result5);
console.assert(JSON.stringify(result5) === JSON.stringify(expected5), "Additional test case 1 failed");
console.log("Additional test case 1 passed!");

const result6 = sortArray([-1, -3, 5, 2, 0, -10]);
const expected6 = [-10, -3, -1, 0, 2, 5];
console.log("Result:", result6);
console.assert(JSON.stringify(result6) === JSON.stringify(expected6), "Additional test case 2 failed");
console.log("Additional test case 2 passed!");