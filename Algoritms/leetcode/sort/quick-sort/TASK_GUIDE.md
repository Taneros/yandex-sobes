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

### Your Implementation
Your corrected implementation uses a simple but effective approach:
1. Choose the last element as the pivot
2. Partition the array into elements less than the pivot and elements greater than or equal to the pivot
3. Recursively sort both partitions
4. Combine the results with the pivot in the middle

This approach correctly handles the edge cases and avoids the infinite recursion issue by ensuring the pivot is not included in either partition during recursive calls.

### Time and Space Complexity
- **Time Complexity**: 
  - Average case: O(n log n)
  - Worst case: O(n²) - occurs when the pivot is always the smallest or largest element
  - Best case: O(n log n)
- **Space Complexity**: 
  - O(log n) for the recursion stack in the average case
  - O(n) in the worst case for the recursion stack

## Alternative Implementations

### 1. In-Place Quick Sort (Lomuto Partition)
This implementation sorts the array in-place, reducing space complexity:

```javascript
function quickSortLomuto(nums) {
  if (!nums || nums.length <= 1) return nums;
  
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

1. **Partitioning is Critical**: The way you partition the array significantly affects the algorithm's performance and correctness.

2. **Pivot Selection Matters**: Choosing a good pivot can make the difference between O(n log n) and O(n²) performance.

3. **Avoiding Infinite Recursion**: Always ensure the pivot is not included in the recursive calls to prevent infinite recursion.

4. **Space-Time Tradeoffs**: In-place sorting reduces space complexity but may be more complex to implement.

5. **Handling Duplicates**: For arrays with many duplicate elements, three-way partitioning can be more efficient.

## Common Pitfalls

1. **Including the Pivot in Partitions**: This leads to infinite recursion as we saw in the initial implementation.

2. **Incorrect Base Cases**: Not properly handling edge cases like empty arrays or single elements.

3. **Off-by-One Errors**: Common in partitioning schemes, especially with index management.

4. **Not Copying the Input Array**: Modifying the input array directly when the problem expects a new sorted array.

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