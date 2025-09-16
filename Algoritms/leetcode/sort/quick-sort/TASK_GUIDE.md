# Quick Sort - Complete Guide

## Overview
This guide documents the complete learning journey through implementing an efficient quick sort algorithm. This problem demonstrates divide-and-conquer techniques, partitioning strategies, and recursion fundamentals essential for mastering sorting algorithms in technical interviews.

## Task 1: Sort an Array (Quick Sort)

### Problem Statement
Given an array of integers nums, sort the array in ascending order and return it. You must solve the problem without using any built-in functions in O(nlog(n)) time complexity and with the smallest space complexity possible.

**Function Signature:**
```javascript
function sortArray(nums)
```

### Core Requirements
1. **Divide-and-Conquer**: Implement the quick sort algorithm using recursive partitioning
2. **Partitioning Strategy**: Efficiently rearrange elements around a pivot element
3. **Edge Case Handling**: Handle empty arrays, single elements, and negative numbers
4. **Efficiency**: Achieve O(n log n) time complexity and minimal space complexity

**Expected Behavior:**
```javascript
sortArray([5,2,3,1])        // → [1,2,3,5]
sortArray([5,1,1,2,0,0])    // → [0,0,1,1,2,5]
```

### Initial Guiding Questions

**Core Concepts:**
1. How does the divide-and-conquer approach work in quick sort?
2. What is a pivot element and how does it help in partitioning an array?
3. How can you efficiently partition an array around a pivot element?
4. What are the different strategies for choosing a pivot element?

**Implementation Strategy:**
1. How would you approach dividing an array into smaller subarrays?
2. What's the most efficient way to partition elements around a pivot?
3. How do you handle edge cases like empty arrays or single elements?
4. When should you recursively sort the subarrays?

## Solution Analysis

### Your Implementation Approach
The quick sort problem can be solved elegantly using a divide-and-conquer approach:
1. **Choose a Pivot**: Select an element from the array to act as the pivot
2. **Partition**: Rearrange the array so elements smaller than the pivot come before it, and elements greater come after it
3. **Recursively Sort**: Apply the same process to the subarrays on both sides of the pivot
4. **Combine Results**: Since we're sorting in-place (or creating new arrays), the combination happens naturally

The key insight is that after partitioning, the pivot is in its final sorted position, so we only need to sort the elements on either side of it.

## Feedback on Your Implementation

You've implemented a clear and correct version of the quick sort algorithm that follows the divide-and-conquer paradigm effectively. Let's analyze your implementation in detail:

### Your Implementation (Lines 57-85 in solved/task.js)
```javascript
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
```

**Strengths:**
1. **Correct Logic**: Your implementation correctly handles all the base cases and recursive steps
2. **Clean Structure**: The code is well-structured and easy to follow
3. **Proper Base Cases**: You correctly handle null arrays and single-element arrays
4. **Clear Partitioning**: The partitioning logic is straightforward and easy to understand
5. **Proper Pivot Exclusion**: You correctly exclude the pivot from recursive calls, avoiding infinite recursion

**Areas for Improvement:**
1. **Space Complexity**: Creating new arrays for each partition results in O(n) space complexity, which could be improved with an in-place approach
2. **Pivot Selection**: Always choosing the last element as pivot can lead to worst-case O(n²) performance on already sorted arrays

### Time and Space Complexity

#### Detailed Complexity Analysis of Your Implementation

Let's analyze the time and space complexity of your implementation in detail:

**Time Complexity Analysis:**

Let T(n) be the time complexity of sorting an array of n elements.

1. **Partitioning Step**: O(n)
   - The for loop iterates through n-1 elements
   - Each iteration performs a constant-time comparison and potential array push operation
   - Total time for partitioning: O(n)

2. **Recursive Calls**: 
   - In the best/average case, the pivot divides the array into two roughly equal parts
   - This results in the recurrence relation: T(n) = 2T(n/2) + O(n)
   - Using the Master Theorem or recursion tree method, this solves to O(n log n)
   
   - In the worst case (when the pivot is always the smallest or largest element), 
     the partitioning is highly unbalanced:
     T(n) = T(n-1) + T(0) + O(n) = T(n-1) + O(n)
     This recurrence solves to O(n²)

3. **Combining Results**: O(n)
   - The spread operator ([...left, pivot, ...right]) creates a new array
   - This operation takes O(n) time where n is the total number of elements

**Detailed Recurrence Relations:**

**Best/Average Case:**
T(n) = 2T(n/2) + O(n) + O(n) = 2T(n/2) + O(n)
Solution: T(n) = O(n log n)

**Worst Case:**
T(n) = T(n-1) + T(0) + O(n) + O(n) = T(n-1) + O(n)
Solution: T(n) = O(n²)

**Why Different Cases Occur:**
- **Best Case**: Pivot consistently divides array into two equal halves
- **Average Case**: Pivot consistently divides array into reasonably balanced partitions
- **Worst Case**: Pivot is always the smallest/largest element (e.g., sorted array with last element as pivot)

**Space Complexity Analysis:**

1. **Auxiliary Space for Arrays**: 
   - In each recursive call, we create two new arrays (left and right)
   - The total size of these arrays across all recursion levels is O(n)
   - However, at any given time, we only hold arrays for the current recursion depth

2. **Recursion Stack Space**:
   - **Best/Average Case**: O(log n) - Balanced recursion tree has log n depth
   - **Worst Case**: O(n) - Linear recursion tree has n depth

3. **Total Space Complexity**:
   - **Best/Average Case**: O(n) for auxiliary arrays + O(log n) for recursion = O(n)
   - **Worst Case**: O(n) for auxiliary arrays + O(n) for recursion = O(n)

**Detailed Space Usage Breakdown:**

At any point in the recursion:
- Current level: O(n) space for the current array
- Recursive calls: O(depth) space for the call stack
- Accumulated auxiliary arrays across levels: O(n) total

The key insight is that while we create new arrays at each level, we don't accumulate them indefinitely because of the recursive nature - once a recursive call completes, its arrays can be garbage collected.

**Comparison with Alternative Implementations:**

Your implementation trades space for simplicity:
- **Pros**: Easy to understand and implement, naturally handles edge cases
- **Cons**: Uses O(n) auxiliary space due to creating new arrays, whereas in-place versions use O(log n) space

In contrast, in-place implementations like Lomuto partition:
- **Pros**: O(log n) space complexity in average case
- **Cons**: More complex implementation, modifies input array

## Alternative Implementations

### 1. In-Place Quick Sort (Lomuto Partition)
This implementation sorts the array in-place, reducing space complexity:

```javascript
function quickSortLomuto(nums) {
  if (!nums || nums.length <= 1) return nums; // base case for recursion
  
  function quickSortHelper(arr, low, high) {
    if (low < high) {
      const pivotIndex = partition(arr, low, high);
      quickSortHelper(arr, low, pivotIndex - 1);
      quickSortHelper(arr, pivotIndex + 1, high);
    }
    return arr;
  }
  
  function partition(arr, low, high) {
    const pivot = arr[high]; // Choose last element as pivot
    let i = low - 1; // Index of smaller element
    
    for (let j = low; j < high; j++) {
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]]; // Swap elements
      }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]; // Place pivot in correct position
    return i + 1; // Return pivot index
  }
  
  return quickSortHelper([...nums], 0, nums.length - 1);
}
```

### 2. Hoare Partition Scheme
Hoare's partition scheme uses two indices that start at the ends of the array and move toward each other:

```javascript
function quickSortHoare(nums) {
  if (!nums || nums.length <= 1) return nums;
  
  function quickSortHelper(arr, low, high) {
    if (low < high) {
      const pivotIndex = partition(arr, low, high);
      quickSortHelper(arr, low, pivotIndex);
      quickSortHelper(arr, pivotIndex + 1, high);
    }
    return arr;
  }
  
  function partition(arr, low, high) {
    const pivot = arr[Math.floor((low + high) / 2)]; // Choose middle element as pivot
    let i = low - 1;
    let j = high + 1;
    
    while (true) {
      do {
        i++;
      } while (arr[i] < pivot);
      
      do {
        j--;
      } while (arr[j] > pivot);
      
      if (i >= j) return j;
      
      [arr[i], arr[j]] = [arr[j], arr[i]]; // Swap elements
    }
  }
  
  return quickSortHelper([...nums], 0, nums.length - 1);
}
```

### 3. Random Pivot Selection
To avoid worst-case performance on already sorted arrays, we can randomly select the pivot:

```javascript
function quickSortRandomPivot(nums) {
  if (!nums || nums.length <= 1) return nums;
  
  function quickSortHelper(arr, low, high) {
    if (low < high) {
      // Randomly select pivot and swap with last element
      const randomIndex = Math.floor(Math.random() * (high - low + 1)) + low;
      [arr[randomIndex], arr[high]] = [arr[high], arr[randomIndex]];
      
      const pivotIndex = partition(arr, low, high);
      quickSortHelper(arr, low, pivotIndex - 1);
      quickSortHelper(arr, pivotIndex + 1, high);
    }
    return arr;
  }
  
  function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
  }
  
  return quickSortHelper([...nums], 0, nums.length - 1);
}
```

### 4. Three-Way Partitioning
This approach is efficient for arrays with many duplicate elements:

```javascript
function quickSort3Way(nums) {
  if (!nums || nums.length <= 1) return nums;
  
  function quickSortHelper(arr, low, high) {
    if (low >= high) return arr;
    
    const [lt, gt] = partition(arr, low, high);
    quickSortHelper(arr, low, lt - 1);
    quickSortHelper(arr, gt + 1, high);
    
    return arr;
  }
  
  function partition(arr, low, high) {
    const pivot = arr[low];
    let lt = low;      // arr[low..lt-1] < pivot
    let gt = high;     // arr[gt+1..high] > pivot
    let i = low + 1;   // arr[lt..i-1] == pivot
    
    while (i <= gt) {
      if (arr[i] < pivot) {
        [arr[lt], arr[i]] = [arr[i], arr[lt]];
        lt++;
        i++;
      } else if (arr[i] > pivot) {
        [arr[gt], arr[i]] = [arr[i], arr[gt]];
        gt--;
      } else {
        i++;
      }
    }
    
    return [lt, gt]; // Return bounds of equal elements
  }
  
  return quickSortHelper([...nums], 0, nums.length - 1);
}
```

### 5. Iterative Implementation
An iterative version that uses an explicit stack instead of recursion:

```javascript
function quickSortIterative(nums) {
  if (!nums || nums.length <= 1) return nums;
  
  const arr = [...nums];
  const stack = [];
  
  stack.push(0);
  stack.push(arr.length - 1);
  
  while (stack.length > 0) {
    const high = stack.pop();
    const low = stack.pop();
    
    if (low < high) {
      const pivotIndex = partition(arr, low, high);
      
      // Push left subarray indices
      stack.push(low);
      stack.push(pivotIndex - 1);
      
      // Push right subarray indices
      stack.push(pivotIndex + 1);
      stack.push(high);
    }
  }
  
  function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }
    
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
  }
  
  return arr;
}
```

## Key Learning Points

1. **Divide-and-Conquer**: Quick sort is a classic example of the divide-and-conquer algorithmic paradigm
2. **Partitioning Strategies**: Different partitioning schemes (Lomuto, Hoare) have different trade-offs
3. **Pivot Selection**: The choice of pivot significantly affects performance
4. **Space-Time Tradeoffs**: Your implementation prioritizes clarity over space efficiency
5. **Recursion Management**: Properly managing recursion depth is crucial to avoid stack overflow

## Common Pitfalls

1. **Including the Pivot in Partitions**: This leads to infinite recursion as we saw in the initial implementation
2. **Incorrect Base Cases**: Not properly handling edge cases like empty arrays or single elements
3. **Off-by-One Errors**: Common in partitioning schemes, especially with index management
4. **Not Copying the Input Array**: Modifying the input array directly when the problem expects a new sorted array
5. **Poor Pivot Selection**: Always choosing the same element can lead to worst-case performance

## When to Use Quick Sort

Quick sort is an excellent choice when:
- Average-case performance is more important than worst-case performance
- Memory usage is a concern (in-place versions)
- The data is not already sorted or nearly sorted
- You can afford a small probability of worst-case performance

It's less suitable when:
- Consistent O(n log n) performance is required
- The data is already mostly sorted
- Stability is required (equal elements maintain relative order)

Now that you've set up the quick sort problem, you can start working on your implementation in the task/task.js file. 

Think about the guiding questions in START_TASK.md and consider how the divide-and-conquer approach with partitioning might help solve this problem efficiently. The key insight is to choose a pivot element and partition the array around it, then recursively sort the subarrays.

When you're ready, implement your solution in task/task.js and test it against the provided test cases. Once you've completed your implementation, I can help you analyze it and provide feedback following our mentorship approach.

Some key things to consider as you work on this problem:
1. How will you choose your pivot element?
2. What condition will trigger the partitioning process?
3. How does the recursion work in quick sort?

Take your time and try to work through it step by step. When you're ready to discuss your approach or need some hints, just let me know!