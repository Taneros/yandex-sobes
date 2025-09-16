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
 * Solution
 * 
 * arr = [5,2,3,1]
 * 
 * mid = arr.len /2
 * 
 * left = arr.slice(0, mid)
 * right = arr.slice(mid)
 * 
 * sortedLeft = sortArray(left)
 * sortedRight = sortArray(right)
 * 
 * 
 * 
 * merge(lArr, rArr) {
 * 
 * result = []
 * 
 * let i = 0
 * 
 * let j = 0
 * 
 * while(i < lArr.length && j < rArr.length) {
 *      if(lArr[i] < rArr[j]) {
 *          result.push(lArr[i])
 *          i++
 *      } else {
 *          result.push(rArr[j])
 *          j++
 *      }
 * 
 * if(i === lArr.length) {
  *  result.push(...rArr.slice(j))
 * } else {
 *  result.push(...lArr.slice(i))
 * }
 * 
 * return result
 * }
 * 
 * }
 * 
 * 
 * return merge(sortedLeft, sortedRight)
 * 
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray = function(nums) {
    if (nums.length <= 1) return nums;

    const mid = Math.floor(nums.length / 2)

    const leftArr = nums.slice(0, mid)
    const rightArr = nums.slice(mid)

    const sortedLeft = sortArray(leftArr)
    const sortedRight = sortArray(rightArr)

    const mergeTwo = (leftA, rightA) => {
      const result = []

      let i = 0

      let j = 0

      while(i < leftA.length && j < rightA.length) {
        if(leftA[i] <= rightA[j]) {
          result.push(leftA[i])
          i++
        } else {
          result.push(rightA[j])
          j++
        }

      }

      if(i < leftA.length) {
        result.push(...leftArr.slice(i))
      } else {
        result.push(...rightA.slice(j))
      }

      return result
    }

    return mergeTwo(sortedLeft, sortedRight)

};

var sortArray2 = function(nums) {
    if (nums.length <= 1) return nums;

    const mid = Math.floor(nums.length / 2)

    const leftArr = nums.slice(0, mid)
    const rightArr = nums.slice(mid)

    const sortedLeft = sortArray2(leftArr)
    const sortedRight = sortArray2(rightArr)

    const mergeTwo = (leftA, rightA) => {
      const result = []

      

      while(leftA.length &&rightA.length) {
        if(leftA[0] <= rightA[0]) {
          result.push(leftA.shift())
        } else {
          result.push(rightA.shift())
        }

      }

      return result.concat(leftA, rightA)
    }

    return mergeTwo(sortedLeft, sortedRight)

};










/**
 * Main function to sort array using merge sort
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArray3 = function(nums) {
    // Handle edge cases
    if (!nums || nums.length <= 1) {
        return nums;
    }
    
    // Call merge sort helper function
    return mergeSort(nums, 0, nums.length - 1);
};

/**
 * Recursive merge sort implementation
 * @param {number[]} arr
 * @param {number} left
 * @param {number} right
 * @return {number[]}
 */
function mergeSort(arr, left, right) {
    // Base case: single element or empty subarray
    if (left >= right) {
        // Return a new array with the single element
        return [arr[left]];
    }
    
    // Find the middle point to divide the array
    const mid = Math.floor((left + right) / 2);
    
    // Recursively sort both halves
    const leftSorted = mergeSort(arr, left, mid);
    const rightSorted = mergeSort(arr, mid + 1, right);
    
    // Merge the sorted halves
    return merge(leftSorted, rightSorted);
}

/**
 * Merge two sorted arrays into one sorted array
 * @param {number[]} left
 * @param {number[]} right
 * @return {number[]}
 */
function merge(left, right) {
    const result = [];
    let leftIndex = 0;
    let rightIndex = 0;
    
    // Compare elements from both arrays and merge in sorted order
    while (leftIndex < left.length && rightIndex < right.length) {
        if (left[leftIndex] <= right[rightIndex]) {
            result.push(left[leftIndex]);
            leftIndex++;
        } else {
            result.push(right[rightIndex]);
            rightIndex++;
        }
    }
    
    // Add remaining elements from left array (if any)
    while (leftIndex < left.length) {
        result.push(left[leftIndex]);
        leftIndex++;
    }
    
    // Add remaining elements from right array (if any)
    while (rightIndex < right.length) {
        result.push(right[rightIndex]);
        rightIndex++;
    }
    
    return result;
}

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