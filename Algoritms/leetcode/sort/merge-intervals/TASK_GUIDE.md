# Merge Intervals - Complete Guide

## Overview
This guide documents the complete learning journey through implementing an efficient algorithm to merge overlapping intervals. This problem demonstrates sorting techniques, greedy algorithms, and interval manipulation essential for mastering array-based algorithms in technical interviews.

## Task 1: Merge Intervals

### Problem Statement
Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.

**Function Signature:**
```javascript
function merge(intervals)
```

**Core Requirements:**
1. **Overlap Detection**: Identify intervals that overlap or are adjacent
2. **Interval Merging**: Combine overlapping intervals into single intervals
3. **Edge Case Handling**: Handle empty arrays, single intervals, and non-overlapping intervals
4. **Efficiency**: Optimal time and space complexity for large inputs

**Expected Behavior:**
```javascript
merge([[1,3],[2,6],[8,10],[15,18]]) // → [[1,6],[8,10],[15,18]]
merge([[1,4],[4,5]])               // → [[1,5]]
```

### Initial Guiding Questions

**Core Concepts:**
1. How can you efficiently identify overlapping intervals in an array?
2. What approach would you take to merge intervals that overlap or are adjacent?
3. How does sorting the intervals help in solving this problem?
4. What data structure would be most suitable for storing the merged result?

**Implementation Strategy:**
1. How would you determine if two intervals overlap?
2. What's the most efficient way to process all intervals to find merges?
3. How do you handle edge cases like empty arrays or single intervals?
4. When should you add an interval to the result vs merge it with the last one?

Now that you've set up the merge intervals problem, you can start working on your implementation in the task/task.js file. 

Think about the guiding questions in START_TASK.md and consider how sorting and a greedy approach might help solve this problem efficiently. The key insight is to sort the intervals by their start times and then process them sequentially, merging overlapping ones.

When you're ready, implement your solution in task/task.js and test it against the provided test cases. Once you've completed your implementation, I can help you analyze it and provide feedback following our mentorship approach.

Some key things to consider as you work on this problem:
1. How will you determine if two intervals overlap?
2. What condition will trigger you to merge intervals vs add them separately?
3. How does sorting help optimize the solution?

Take your time and try to work through it step by step. When you're ready to discuss your approach or need some hints, just let me know!