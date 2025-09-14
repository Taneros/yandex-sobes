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
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) {
    // Handle edge cases
    if (!intervals || intervals.length === 0) {
        return [];
    }
    
    // Sort intervals by start time
    intervals.sort((a, b) => a[0] - b[0]);
    
    // Initialize result with the first interval
    const merged = [intervals[0]];
    
    // Process remaining intervals
    for (let i = 1; i < intervals.length; i++) {
        const current = intervals[i];
        const lastMerged = merged[merged.length - 1];
        
        // If current interval overlaps with the last merged interval
        if (current[0] <= lastMerged[1]) {
            // Merge intervals by updating the end time of the last merged interval
            lastMerged[1] = Math.max(lastMerged[1], current[1]);
        } else {
            // No overlap, add current interval to merged list
            merged.push(current);
        }
    }
    
    return merged;
};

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

// Additional test cases
console.log("Testing additional cases...");
const result5 = merge([[1,4],[0,4]]);
const expected5 = [[0,4]];
console.log("Result:", result5);
console.assert(JSON.stringify(result5) === JSON.stringify(expected5), "Additional test case 1 failed");
console.log("Additional test case 1 passed!");

const result6 = merge([[1,4],[2,3]]);
const expected6 = [[1,4]];
console.log("Result:", result6);
console.assert(JSON.stringify(result6) === JSON.stringify(expected6), "Additional test case 2 failed");
console.log("Additional test case 2 passed!");

const result7 = merge([[1,3],[5,7],[2,4],[6,8]]);
const expected7 = [[1,4],[5,8]];
console.log("Result:", result7);
console.assert(JSON.stringify(result7) === JSON.stringify(expected7), "Additional test case 3 failed");
console.log("Additional test case 3 passed!");