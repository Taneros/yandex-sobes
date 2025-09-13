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
var dailyTemperatures = function(temperatures) {
    const result = new Array(temperatures.length).fill(0);
    const stack = []; // Stack to store indices of temperatures
    
    for (let i = 0; i < temperatures.length; i++) {
        // While stack is not empty and current temperature is greater than 
        // the temperature at the index stored at the top of the stack
        while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
            const index = stack.pop();
            result[index] = i - index;
        }
        stack.push(i);
    }
    
    return result;
};

// Test cases for verification
console.log("Testing basic cases...");
console.log(dailyTemperatures([73,74,75,71,69,72,76,73])); // Should return [1,1,4,2,1,1,0,0]
console.log(dailyTemperatures([30,40,50,60])); // Should return [1,1,1,0]
console.log(dailyTemperatures([30,60,90])); // Should return [1,1,0]

console.log("Testing edge cases...");
console.log(dailyTemperatures([30])); // Should return [0]
console.log(dailyTemperatures([90,80,70,60,50])); // Should return [0,0,0,0,0]

// Additional test cases
console.log("Testing additional cases...");
console.log(dailyTemperatures([55,38,53,81,61,93,97,32,43,78])); // Should return [3,1,1,2,1,1,0,1,1,0]
console.log(dailyTemperatures([30,30,30,30])); // Should return [0,0,0,0]
console.log(dailyTemperatures([70,69,68,67,66,65,64,63,62,61,60])); // Should return [0,0,0,0,0,0,0,0,0,0,0]