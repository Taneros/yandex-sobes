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
 * 
 * solution
 * 
 

arr = [73,74,75,71,69,72,76,73]

result []

stack []

idx 0

    73 
        => stack [idx]


idx 1

    74

    74 > arr[stack[-1]] ? yes 
                        => lastStack = stack.pop()
    result[idx-1] = idx - lastStack

    stack.push(idx)


idx 2

    75

    75 > arr[stack[-1]] ? yes 
            => lastStack = stack.pop()
        
    result[idx-1] = idx - lastStack

    stack.push(idx)


idx 3

    71

    71 > arr[stack[-1]] ? no
                        =>
    stack.puch(idx)
 * 
 * 
 */

/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(temperatures) {
    const result = new Array(temperatures.length).fill(0)

    const stack = [] 

    /**
     * i  num  s   res 
     * 0  73 [0]  [0...]
     * 1  74  []  [1,0...]
     * 2  75  [2] [1,0...]
     * 3  71  [2,3] [1,0, ...]
     * 4  69  [2,3,4] [1, 0,...]
     * 5  72  [2,3,]  [1, 0, 0, 1,0...]
     */

    temperatures.forEach((temp, idx) => {

        while(stack.length !== 0 && temp > temperatures[stack[stack.length-1]]) {
            let lastStack = stack.pop()
            result[lastStack] = idx - lastStack

        }
        stack.push(idx)
    })

    return result
};

var dailyTemperatures2 = function(temperatures) {
    const result = new Array(temperatures.length).fill(0)

    const stack = [] 

    /**
     * i  num  s   res 
     * 0  73  [0]  [0,...]
     * 1  74  [1]   [1, 1...]
     * 2  75  [2]   [1, 1...]
     * 3  71  [2,3] [1, 1, ...]
     * 4  69  [2,3,4] [1, 1, 0, 1, 0...]
     * 5  72  [2,5]  [1, 0, 0, 2, 1...]
     * 6  76  []  [1, 0, 4, 2, 1, 1, ...]
     */

    temperatures.forEach((temp, idx) => {

        while(stack.length !== 0 ) {
            
            const lastStackIdx = stack[stack.length-1]
            const prevTemp = temperatures[lastStackIdx]

            
            if (temp <= prevTemp) {
                break
            } else {
                const prevIdx = stack.pop()
                result[prevIdx] = idx - prevIdx
            }

        }

        stack.push(idx)
    })

    return result
};



// Test cases for verification
console.log("Testing basic cases...");
const result1 = dailyTemperatures([73,74,75,71,69,72,76,73]);
const expected1 = [1,1,4,2,1,1,0,0];
console.log("Result:", result1);
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic test case 1 failed");
console.log("Basic test case 1 passed!");

const result2 = dailyTemperatures([30,40,50,60]);
const expected2 = [1,1,1,0];
console.log("Result:", result2);
console.assert(JSON.stringify(result2) === JSON.stringify(expected2), "Basic test case 2 failed");
console.log("Basic test case 2 passed!");

const result3 = dailyTemperatures([30,60,90]);
const expected3 = [1,1,0];
console.log("Result:", result3);
console.assert(JSON.stringify(result3) === JSON.stringify(expected3), "Basic test case 3 failed");
console.log("Basic test case 3 passed!");

console.log("Testing edge cases...");
const result4 = dailyTemperatures([30]);
const expected4 = [0];
console.log("Result:", result4);
console.assert(JSON.stringify(result4) === JSON.stringify(expected4), "Edge case 1 failed");
console.log("Edge case 1 passed!");

const result5 = dailyTemperatures([90,80,70,60,50]);
const expected5 = [0,0,0,0,0];
console.log("Result:", result5);
console.assert(JSON.stringify(result5) === JSON.stringify(expected5), "Edge case 2 failed");
console.log("Edge case 2 passed!");
