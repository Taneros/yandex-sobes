# Merge Sort - Complete Guide

## Overview
This guide documents the complete learning journey through implementing an efficient merge sort algorithm. This problem demonstrates divide-and-conquer techniques, recursion fundamentals, and the important concept of stable sorting algorithms essential for mastering sorting algorithms in technical interviews.

## Task 1: Sort an Array (Merge Sort)

### Problem Statement
Given an array of integers nums, sort the array in ascending order and return it. You must solve the problem without using any built-in functions in O(nlog(n)) time complexity and with the smallest space complexity possible.

**Function Signature:**
```javascript
function sortArray(nums)
```

### Core Requirements
1. **Divide-and-Conquer**: Implement the merge sort algorithm using recursive division
2. **Merging Strategy**: Efficiently combine two sorted subarrays into one sorted array
3. **Edge Case Handling**: Handle empty arrays, single elements, and negative numbers
4. **Efficiency**: Achieve O(n log n) time complexity and understand space complexity tradeoffs
5. **Stability**: Maintain the relative order of equal elements

**Expected Behavior:**
```javascript
sortArray([5,2,3,1])        // → [1,2,3,5]
sortArray([5,1,1,2,0,0])    // → [0,0,1,1,2,5]
```

### Initial Guiding Questions

**Core Concepts:**
1. How does the divide-and-conquer approach work in merge sort?
2. What does it mean to "divide" an array in the context of merge sort?
3. How do you "conquer" or solve the subproblems created by dividing?
4. What is the merge process, and how does it work?

**Implementation Strategy:**
1. How would you approach breaking down an array into smaller subarrays?
2. What's the base case for the recursion in merge sort?
3. How would you implement the merging of two sorted arrays?
4. How do you combine the results of the recursive calls?

## Solution Analysis

### Your Implementation Approach
Merge sort follows a classic divide-and-conquer approach:
1. **Divide**: Split the array into two halves
2. **Conquer**: Recursively sort both halves
3. **Combine**: Merge the two sorted halves into a single sorted array

The key insight is that merging two sorted arrays can be done efficiently in O(n) time, and the divide-and-conquer approach ensures we only need to do this log n times.

### Time and Space Complexity
- **Time Complexity**: O(n log n) in all cases (best, average, and worst)
  - The array is divided in half log n times
  - Each merge operation takes O(n) time
- **Space Complexity**: O(n log n) for your implementation
  - We need additional space to store the merged arrays during the merge process
  - The recursion stack depth is O(log n)
  - Creating new arrays with slice() at each level results in O(n log n) space usage

### Stability
Merge sort is a stable sorting algorithm, meaning that equal elements maintain their relative order from the input to the output. This is an important property that quicksort does not guarantee.

## Feedback on Your Implementation

### Strengths:
1. **Clear and readable** - Your implementation is easy to understand and follows the divide-and-conquer pattern correctly
2. **Proper base case handling** - You correctly handle arrays with 0 or 1 elements
3. **Correct merge logic** - Your merge function properly combines two sorted arrays
4. **Stable sorting** - Your implementation maintains the relative order of equal elements

### Areas for Improvement:
1. **Variable naming consistency** - In your merge function, you used [leftArr](file:///Users/ren/dev/mentoring/yandex-sobes/Algoritms/leetcode/sort/merge-sort/task/task.js#L77-L77)/[rightArr](file:///Users/ren/dev/mentoring/yandex-sobes/Algoritms/leetcode/sort/merge-sort/task/task.js#L78-L78) instead of the function parameters `leftA`/`rightA` when adding remaining elements
2. **Space efficiency** - Creating new arrays with `slice()` at each recursive call increases space complexity

### Corrected Version of Your Implementation:
```javascript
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

      // Fixed variable names here
      if(i < leftA.length) {
        result.push(...leftA.slice(i))  // Use leftA instead of leftArr
      } else {
        result.push(...rightA.slice(j))  // Use rightA instead of rightArr
      }

      return result
    }

    return mergeTwo(sortedLeft, sortedRight)
};
```

## Alternative Implementations

### 1. In-Place Merge Sort (More Memory Efficient)
This approach reduces space complexity by working with indices rather than creating new arrays:

```javascript
var sortArray = function(nums) {
    if (!nums || nums.length <= 1) return nums;
    
    function mergeSort(arr, left, right) {
        if (left >= right) return;
        
        const mid = Math.floor((left + right) / 2);
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        merge(arr, left, mid, right);
    }
    
    function merge(arr, left, mid, right) {
        // Create temporary arrays for the two subarrays
        const leftArr = arr.slice(left, mid + 1);
        const rightArr = arr.slice(mid + 1, right + 1);
        
        let i = 0, j = 0, k = left;
        
        // Merge the temporary arrays back into arr[left..right]
        while (i < leftArr.length && j < rightArr.length) {
            if (leftArr[i] <= rightArr[j]) {
                arr[k] = leftArr[i];
                i++;
            } else {
                arr[k] = rightArr[j];
                j++;
            }
            k++;
        }
        
        // Copy remaining elements of leftArr[], if any
        while (i < leftArr.length) {
            arr[k] = leftArr[i];
            i++;
            k++;
        }
        
        // Copy remaining elements of rightArr[], if any
        while (j < rightArr.length) {
            arr[k] = rightArr[j];
            j++;
            k++;
        }
    }
    
    mergeSort(nums, 0, nums.length - 1);
    return nums;
};
```

**Space Complexity**: O(n) - Only temporary arrays during merging, not at each recursion level

### 2. Iterative Merge Sort
An iterative approach that avoids recursion:

```javascript
var sortArray = function(nums) {
    if (!nums || nums.length <= 1) return nums;
    
    // Helper function to merge two sorted subarrays
    function merge(left, right) {
        const result = [];
        let i = 0, j = 0;
        
        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) {
                result.push(left[i]);
                i++;
            } else {
                result.push(right[j]);
                j++;
            }
        }
        
        // Add remaining elements
        return result.concat(left.slice(i)).concat(right.slice(j));
    }
    
    // Start with subarrays of size 1, then 2, 4, 8, etc.
    for (let size = 1; size < nums.length; size *= 2) {
        for (let left = 0; left < nums.length - size; left += 2 * size) {
            const mid = left + size - 1;
            const right = Math.min(left + 2 * size - 1, nums.length - 1);
            
            // Create temporary arrays for merging
            const leftArr = nums.slice(left, mid + 1);
            const rightArr = nums.slice(mid + 1, right + 1);
            
            // Merge the two subarrays
            const merged = merge(leftArr, rightArr);
            
            // Copy merged result back to original array
            for (let i = 0; i < merged.length; i++) {
                nums[left + i] = merged[i];
            }
        }
    }
    
    return nums;
};
```

### 3. Bottom-Up Merge Sort
Another iterative approach that builds the solution from the bottom up:

```javascript
var sortArray = function(nums) {
    if (!nums || nums.length <= 1) return nums;
    
    function merge(arr, temp, left, mid, right) {
        // Copy data to temp arrays
        for (let i = left; i <= right; i++) {
            temp[i] = arr[i];
        }
        
        let i = left, j = mid + 1, k = left;
        
        // Merge the temp arrays back into arr[left..right]
        while (i <= mid && j <= right) {
            if (temp[i] <= temp[j]) {
                arr[k] = temp[i];
                i++;
            } else {
                arr[k] = temp[j];
                j++;
            }
            k++;
        }
        
        // Copy remaining elements of left subarray (if any)
        while (i <= mid) {
            arr[k] = temp[i];
            i++;
            k++;
        }
    }
    
    const temp = new Array(nums.length);
    
    // Merge subarrays of size 1, 2, 4, 8, etc.
    for (let size = 1; size < nums.length; size *= 2) {
        for (let left = 0; left < nums.length - size; left += 2 * size) {
            const mid = left + size - 1;
            const right = Math.min(left + 2 * size - 1, nums.length - 1);
            merge(nums, temp, left, mid, right);
        }
    }
    
    return nums;
};
```

## Complexity Analysis Comparison

### Time Complexity Analysis:

| Approach | Best Case | Average Case | Worst Case | Notes |
|----------|-----------|--------------|------------|-------|
| **Your Implementation** | O(n log n) | O(n log n) | O(n log n) | Dominated by recursive division and merging steps |
| **In-Place Merge Sort** | O(n log n) | O(n log n) | O(n log n) | Same time complexity, better space efficiency |
| **Iterative Merge Sort** | O(n log n) | O(n log n) | O(n log n) | Same time complexity, avoids recursion overhead |
| **Bottom-Up Merge Sort** | O(n log n) | O(n log n) | O(n log n) | Same time complexity, most memory efficient |

### Detailed Time Complexity Breakdown:

**Your Implementation:**
Your implementation works by recursively dividing the array into halves until single elements remain, then merging them back together in sorted order.

1. **Algorithm Structure:**
```javascript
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
        result.push(...leftA.slice(i))
      } else {
        result.push(...rightA.slice(j))
      }

      return result
    }

    return mergeTwo(sortedLeft, sortedRight)
};
```

2. **Time Complexity Breakdown:**
   - Base case check: O(1)
   - Midpoint calculation: O(1)
   - Array slicing (left): O(n/2) - Creating new array with first half
   - Array slicing (right): O(n/2) - Creating new array with second half
   - Recursive call (left): T(n/2) - Time for sorting first half
   - Recursive call (right): T(n/2) - Time for sorting second half
   - Merge function:
     - Result array initialization: O(1)
     - Index variables initialization: O(1)
     - While loop iterations: O(n) - At most n iterations for merging
     - For each iteration:
       - Array length checks: O(1)
       - Array indexing: O(1)
       - Comparison operations: O(1)
       - Array push operation: O(1) amortized
     - Remaining elements addition: O(n) - Copying remaining elements
   - Return result: O(1)
   
   - **Recurrence Relation**: T(n) = 2T(n/2) + O(n)
   - **Total Time Complexity**: O(n log n) by the Master Theorem

**Best Case Scenario:**
- Input: `[1]` (single element array)
- Operations: O(1) for base case check
- Time Complexity: O(1)

**Average Case Scenario:**
- Input: `[5,2,3,1]` (random order array)
- Operations: O(n log n) for recursive division + O(n) for merging at each level
- Time Complexity: O(n log n)

**Worst Case Scenario:**
- Input: Any array of n elements
- Operations: O(n log n) for recursive division + O(n) for merging at each level
- Time Complexity: O(n log n)

### Space Complexity Analysis:

| Approach | Space Usage | Explanation |
|----------|-------------|-------------|
| **Your Implementation** | O(n log n) | Creating new arrays at each recursion level |
| **In-Place Merge Sort** | O(n) | Only temporary arrays during merging |
| **Iterative Merge Sort** | O(n) | Temporary arrays for merging subarrays |
| **Bottom-Up Merge Sort** | O(n) | Single temporary array reused throughout |

### Space Complexity Details:

**Your Implementation:**
- Input array: O(n) - Same as input size
- Recursion stack: O(log n) - Maximum depth of recursive calls
- Temporary arrays: O(n log n) - New arrays created at each recursion level
  - At level 1: 2 arrays of size ~n/2 = O(n)
  - At level 2: 4 arrays of size ~n/4 = O(n)
  - At level 3: 8 arrays of size ~n/8 = O(n)
  - ...
  - At level log n: n arrays of size ~1 = O(n)
- Merge result arrays: O(n) - Temporary arrays for merging results
- Loop variables: O(1) - Constant space for loop variables and temporary values
- Total space complexity: O(n) + O(log n) + O(n log n) + O(n) + O(1) = O(n log n)

**In-Place Merge Sort:**
- Input array: O(n) - Same as input size (modified in-place)
- Recursion stack: O(log n) - Maximum depth of recursive calls
- Temporary arrays: O(n) - Only during merge operations
- Loop variables: O(1) - Constant space for loop variables and temporary values
- Total space complexity: O(n) + O(log n) + O(n) + O(1) = O(n)

**Best Case Space Scenario:**
- Input: `[1]` (single element array)
- Operations: O(1) for base case, no recursion
- Space Complexity: O(1)

**Worst Case Space Scenario:**
- Input: `[5,2,3,1,6,4,8,7]` (any array requiring full recursion)
- Operations: O(n log n) for temporary arrays at all recursion levels
- Space Complexity: O(n log n) for your implementation, O(n) for optimized versions

### Practical Performance Characteristics:

**Time Efficiency:**
- **Consistency**: O(n log n) guaranteed performance regardless of input order
- **Comparison Operations**: O(n log n) comparisons in all cases
- **Data Movement**: O(n log n) element movements during merge operations

**Space Efficiency:**
- **Your Implementation**: O(n log n) space due to array creation at each level
- **Optimized Versions**: O(n) space, significantly more memory efficient
- **Recursion Overhead**: O(log n) stack space for all implementations

**Cache Performance:**
- **Array Access Patterns**: Sequential access during merge operations
- **Memory Locality**: Good locality of reference in merge steps
- **Cache Misses**: Minimal cache misses due to predictable access patterns

**Stability:**
- All merge sort implementations maintain stability
- Equal elements retain their relative order from input to output
- Stability achieved by using `<=` comparison in merge operations

## Key Learning Points

1. **Trade-offs**: There's often a trade-off between readability and efficiency. Your implementation is very readable but less memory efficient.

2. **Variable naming consistency**: Consistent variable naming helps prevent bugs and makes code easier to maintain.

3. **Memory management**: Understanding how different approaches affect memory usage is crucial for optimizing algorithms.

4. **Algorithmic patterns**: All these approaches follow the same fundamental merge sort logic but differ in implementation details.

5. **Stability preservation**: Maintaining the relative order of equal elements is important in many applications.

## Common Pitfalls

1. **Variable naming inconsistency** - Using different variable names in different parts of the function (as in your original implementation)
2. **Incorrect base cases** - Not properly handling edge cases like empty arrays or single elements
3. **Off-by-One Errors** - Common in calculating the midpoint and dividing the array
4. **Inefficient Merging** - Not properly managing indices during the merge process
5. **Memory Management** - Creating unnecessary temporary arrays or not cleaning up properly
6. **Forgetting Stability** - When implementing the merge, not preserving the relative order of equal elements

## When to Use Merge Sort

Merge sort is an excellent choice when:
- Consistent O(n log n) performance is required
- Stability is important
- You're working with linked lists (merge sort is particularly efficient for linked lists)
- You need to sort large datasets
- You're doing external sorting (sorting data that doesn't fit in memory)

It's less suitable when:
- Memory usage is extremely constrained
- You're working with small arrays where simpler algorithms might be faster
- The data is already mostly sorted (quicksort might be faster in this case)

## Comparison with Quick Sort

| Aspect | Merge Sort | Quick Sort |
|--------|------------|------------|
| Time Complexity (Average) | O(n log n) | O(n log n) |
| Time Complexity (Worst) | O(n log n) | O(n²) |
| Space Complexity | O(n) | O(log n) |
| Stability | Stable | Not stable |
| Performance Predictability | Consistent | Variable |
| In-place Sorting | No | Yes (can be implemented) |

Now that you've set up the merge sort problem, you can start working on your implementation in the task/task.js file. 

Think about the guiding questions in START_TASK.md and consider how the divide-and-conquer approach with merging might help solve this problem efficiently. The key insight is to recursively divide the array until you have single elements, then merge them back together in sorted order.

When you're ready, implement your solution in task/task.js and test it against the provided test cases. Once you've completed your implementation, I can help you analyze it and provide feedback following our mentorship approach.

Some key things to consider as you work on this problem:
1. How will you divide the array into smaller subarrays?
2. What is the base case for your recursion?
3. How will you merge two sorted subarrays efficiently?
4. How do you ensure your merge process maintains stability?

Take your time and try to work through it step by step. When you're ready to discuss your approach or need some hints, just let me know!