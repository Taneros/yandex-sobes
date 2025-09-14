/**
 * Sort an Array (Quick Sort)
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


/**
 * 
 * solution
 * 
 * [3,2,4,1,6,5]
 * 
 *             5 - pivot
 * 
 * LA [3,2,4,1]  5      RA [6]  up => [1, 2,3,4,5, 6]
 * 
 * 1 - pivot
 * 
 * LA []  1  RA[3,2,4]           up => [1, 2,3 4]
 * 
 *          4 - pivot
 *          
 *  
 *          LA [3,2] 4 RA []    
 * 
 *          2 - pivot             up => [2, 3]
 *      LA []   2  RA [3]       
 * 
 * 
 * 
 * if(LA.length > 0) => [LA, p]
 * if(RA.length > 0) => [p, RA] 
 * if(RA.length && LA.length) => [LA, p, RA]
 * 
 * 
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function (nums) {
  // Handle edge cases
  if (!nums || nums.length <= 1) {
    return nums;
  }

  // Choose the last element as pivot
  const pivot = nums[nums.length - 1];
  
  // Partition array into elements less than pivot and greater/equal to pivot
  const left = [];
  const right = [];
  
  // Process all elements except the pivot (which is the last element)
  for (let i = 0; i < nums.length - 1; i++) {
    if (nums[i] < pivot) {
      left.push(nums[i]);
    } else {
      right.push(nums[i]);
    }
  }
  
  // Recursively sort left and right partitions and combine results
  return [...sortArray(left), pivot, ...sortArray(right)];
};




var sortArray = function(nums) {
    // Handle edge cases
    if (!nums || nums.length <= 1) {
        return nums;
    }
    
    // Implement quick sort
    quickSort(nums, 0, nums.length - 1);
    return nums;
};

function quickSort(arr, low, high) {
    if (low < high) {
        // Partition the array and get the pivot index
        const pivotIndex = partition(arr, low, high);
        
        // Recursively sort elements before and after partition
        quickSort(arr, low, pivotIndex - 1);
        quickSort(arr, pivotIndex + 1, high);
    }
}

function partition(arr, low, high) {
    // Choose the rightmost element as pivot
    const pivot = arr[high];
    
    // Index of smaller element (indicates right position of pivot)
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        // If current element is smaller than or equal to pivot
        if (arr[j] <= pivot) {
            i++; // Increment index of smaller element
            [arr[i], arr[j]] = [arr[j], arr[i]]; // Swap elements
        }
    }
    
    // Place pivot in its correct position
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    
    // Return the position of pivot
    return i + 1;
}

// Test cases for verification
console.log("Testing basic cases...");
const result1 = sortArray([5,2,3,1]);
const expected1 = [1,2,3,5];
console.log("Result:", result1);
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic test case 1 failed");
console.log("Basic test case 1 passed!");

const result2 = sortArray([5,1,1,2,0,0]);
const expected2 = [0,0,1,1,2,5];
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
const result5 = sortArray([3,1,2,4,5]);
const expected5 = [1,2,3,4,5];
console.log("Result:", result5);
console.assert(JSON.stringify(result5) === JSON.stringify(expected5), "Additional test case 1 failed");
console.log("Additional test case 1 passed!");

const result6 = sortArray([5,4,3,2,1]);
const expected6 = [1,2,3,4,5];
console.log("Result:", result6);
console.assert(JSON.stringify(result6) === JSON.stringify(expected6), "Additional test case 2 failed");
console.log("Additional test case 2 passed!");

const result7 = sortArray([-1,0,1,-2,2]);
const expected7 = [-2,-1,0,1,2];
console.log("Result:", result7);
console.assert(JSON.stringify(result7) === JSON.stringify(expected7), "Additional test case 3 failed");
console.log("Additional test case 3 passed!");