/**
 * Merge Intervals
 * 
 * Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals,
 * and return an array of the non-overlapping intervals that cover all the intervals in the input.
 * 
 * Examples:
 * Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
 * Output: [[1,6],[8,10],[15,18]]
 * Explanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].
 * 
 * Input: intervals = [[1,4],[4,5]]
 * Output: [[1,5]]
 * Explanation: Intervals [1,4] and [4,5] are considered overlapping.
 * 
 * Constraints:
 * 1 <= intervals.length <= 10^4
 * intervals[i].length == 2
 * 0 <= starti <= endi <= 10^4
 */

/**
 * 
 * solution 
 * 
 * [a,b] and [c,d]
 * 
 * overlap when
 * 
 * a <= c <= b
 * 
 * adjacent b+1 == c
 * 
 * 
 * 
 */

/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) {
   if(intervals.length < 2) {
    return intervals
   }

   const sortedIntervals = intervals.sort((a, b) => a[0] - b[0]);

   const result = [sortedIntervals[0]]

   for(let i = 1; i < sortedIntervals.length; i++) {
      const last = result[result.length-1]
      const lastEnd = last[1]
      const current = sortedIntervals[i]
      const currentStart = current[0]

      if(currentStart <= lastEnd) {
        last[1] = Math.max(last[1], current[1])
      } else {
        result.push(current)
      }
   }

   return result
};

// /**
//  * @param {number[][]} intervals
//  * @return {number[][]}
//  */
// var merge = function(intervals) {
//     // Your implementation here
// };

// Test cases for verification
console.log("Testing basic cases...");
const result1 = merge([[1,3],[2,6],[8,10],[15,18]]);
const expected1 = [[1,6],[8,10],[15,18]];
console.log("Result:", result1);
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic test case 1 failed");
console.log("Basic test case 1 passed!");

const result2 = merge([[1,4],[4,5]]);
const expected2 = [[1,5]];
console.log("Result:", result2);
console.assert(JSON.stringify(result2) === JSON.stringify(expected2), "Basic test case 2 failed");
console.log("Basic test case 2 passed!");

console.log("Testing edge cases...");
const result3 = merge([]);
const expected3 = [];
console.log("Result:", result3);
console.assert(JSON.stringify(result3) === JSON.stringify(expected3), "Edge case 1 failed");
console.log("Edge case 1 passed!");

const result4 = merge([[1,4]]);
const expected4 = [[1,4]];
console.log("Result:", result4);
console.assert(JSON.stringify(result4) === JSON.stringify(expected4), "Edge case 2 failed");
console.log("Edge case 2 passed!");