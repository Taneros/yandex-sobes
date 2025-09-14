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
- **Space Complexity**: O(n)
  - We need additional space to store the merged arrays during the merge process
  - The recursion stack depth is O(log n), but the dominant factor is the temporary arrays

### Stability
Merge sort is a stable sorting algorithm, meaning that equal elements maintain their relative order from the input to the output. This is an important property that quicksort does not guarantee.

## Key Learning Points

1. **Divide-and-Conquer Pattern**: Merge sort is a classic example of this important algorithmic paradigm.

2. **Recursion**: Understanding how the recursive calls work and how the results are combined is crucial.

3. **Merging Process**: The merge function is the heart of merge sort and needs to be implemented carefully.

4. **Stability**: Understanding what algorithmic stability means and why it's important.

5. **Predictable Performance**: Unlike quicksort, merge sort has consistent O(n log n) performance.

## Common Pitfalls

1. **Incorrect Base Cases**: Not properly handling edge cases like empty arrays or single elements.

2. **Off-by-One Errors**: Common in calculating the midpoint and dividing the array.

3. **Inefficient Merging**: Not properly managing indices during the merge process.

4. **Memory Management**: Creating unnecessary temporary arrays or not cleaning up properly.

5. **Forgetting Stability**: When implementing the merge, not preserving the relative order of equal elements.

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