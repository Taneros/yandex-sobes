/**
 * Daily Temperatures
 * 
 * Given an array of integers temperatures represents the daily temperatures, 
 * return an array answer such that answer[i] is the number of days you have 
 * to wait after the ith day to get a warmer temperature. If there is no future 
 * day for which this is possible, keep answer[i] == 0 instead.
 * 
 * Examples:
 * Input: temperatures = [73,74,75,71,69,72,76,73]
 * Output: [1,1,4,2,1,1,0,0]
 * 
 * Input: temperatures = [30,40,50,60]
 * Output: [1,1,1,0]
 * 
 * Input: temperatures = [30,60,90]
 * Output: [1,1,0]
 * 
 * Constraints:
 * 1 <= temperatures.length <= 10^5
 * 30 <= temperatures[i] <= 100
 */

/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function (temperatures) {

};

// Test cases for verification
console.log("Testing basic cases...");
const result1 = dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]);
const expected1 = [1, 1, 4, 2, 1, 1, 0, 0];
console.log("Result:", result1);
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic test case 1 failed");
console.log("Basic test case 1 passed!");

const result2 = dailyTemperatures([30, 40, 50, 60]);
const expected2 = [1, 1, 1, 0];
console.log("Result:", result2);
console.assert(JSON.stringify(result2) === JSON.stringify(expected2), "Basic test case 2 failed");
console.log("Basic test case 2 passed!");

const result3 = dailyTemperatures([30, 60, 90]);
const expected3 = [1, 1, 0];
console.log("Result:", result3);
console.assert(JSON.stringify(result3) === JSON.stringify(expected3), "Basic test case 3 failed");
console.log("Basic test case 3 passed!");

console.log("Testing edge cases...");
const result4 = dailyTemperatures([30]);
const expected4 = [0];
console.log("Result:", result4);
console.assert(JSON.stringify(result4) === JSON.stringify(expected4), "Edge case 1 failed");
console.log("Edge case 1 passed!");

const result5 = dailyTemperatures([90, 80, 70, 60, 50]);
const expected5 = [0, 0, 0, 0, 0];
console.log("Result:", result5);
console.assert(JSON.stringify(result5) === JSON.stringify(expected5), "Edge case 2 failed");
console.log("Edge case 2 passed!");
