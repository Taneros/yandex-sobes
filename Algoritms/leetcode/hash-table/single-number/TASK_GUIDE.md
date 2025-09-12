# Single Number - Task Guide

## Overview
This guide documents the implementation of an algorithm to find the unique number in an array where every other element appears exactly twice. This problem demonstrates the power of bit manipulation, specifically the XOR operation, to solve problems with optimal time and space complexity.

## Problem Statement
Given a non-empty array of integers `nums`, every element appears twice except for one. Find that single one.

**Constraints:**
- Implement a solution with linear runtime complexity O(n)
- Use only constant extra space O(1)
- 1 <= nums.length <= 3 * 10^4
- -3 * 10^4 <= nums[i] <= 3 * 10^4
- Each element appears twice except for one element which appears only once

**Examples:**
```
Input: nums = [2,2,1]
Output: 1

Input: nums = [4,1,2,1,2]
Output: 4

Input: nums = [1]
Output: 1
```

## Initial Guiding Questions

**Understanding the Problem:**
1. What makes this problem different from similar array problems?
2. Why can't we use a hash table or set to track occurrences?
3. What mathematical properties might help solve this with constant space?

**Exploration Strategies:**
1. How would you solve this with additional space (hash table approach)?
2. What bit manipulation operations might be useful here?
3. What properties of XOR make it suitable for this problem?

**Edge Cases to Consider:**
1. Array with only one element
2. Negative numbers in the array
3. Large numbers at the boundaries of constraints

## Theory & Concepts

**XOR Operation Properties:**
- **Commutative**: a ^ b = b ^ a
- **Associative**: (a ^ b) ^ c = a ^ (b ^ c)
- **Self-inverse**: a ^ a = 0
- **Identity**: a ^ 0 = a

These properties make XOR perfect for this problem because:
1. Order doesn't matter (commutative)
2. All paired numbers will cancel out (a ^ a = 0)
3. The unpaired number will remain (0 ^ a = a)

**Why XOR Works:**
```
Example: [4,1,2,1,2]
Step by step:
0 ^ 4 = 4
4 ^ 1 = 5
5 ^ 2 = 7
7 ^ 1 = 6
6 ^ 2 = 4

Result: 4 (the unique number)
```

**Alternative Approaches:**
1. **Hash Table**: Count occurrences - O(n) time, O(n) space
2. **Sorting**: Group pairs together - O(n log n) time, O(1) space
3. **Math**: 2 * (sum of unique elements) - (sum of array) - O(n) time, O(n) space
4. **XOR**: Optimal solution - O(n) time, O(1) space

## Solution Evolution

**Implementation Journey:**

The optimal solution uses XOR bit manipulation:

```javascript
var singleNumber = function(nums) {
    let result = 0;
    
    for(let num of nums) {
        result = result ^ num;
    }
    
    return result;
};
```

**Key Insights:**
1. Initialize result to 0 (identity property of XOR)
2. XOR all numbers together
3. Paired numbers cancel out, leaving only the unique number

**Why This Approach:**
- **Linear Time**: Single pass through the array
- **Constant Space**: Only one variable needed
- **Elegant Solution**: Leverages mathematical properties
- **No Edge Cases**: Works for all valid inputs

## Complexity Analysis

**Variable Definitions:**
- **n**: Number of elements in the input array

**Time Complexity Comparison:**

| Approach | Best Case | Average Case | Worst Case | Notes |
|----------|-----------|--------------|------------|-------|
| **XOR** | O(n) | O(n) | O(n) | Optimal linear time |
| **Hash Table** | O(n) | O(n) | O(n) | Requires two passes |
| **Mathematical** | O(n) | O(n) | O(n) | Requires two passes |

**Detailed Time Complexity Analysis:**

**XOR Approach (User's Solution):**
The XOR approach works by leveraging the mathematical properties of XOR operations to find the unique number.

1. **Algorithm Structure:**
```javascript
var singleNumber = function(nums) {
    let result = 0;
    
    for(let num of nums) {
        result = result ^ num;
    }
    
    return result;
};
```

2. **Time Complexity Breakdown:**
   - Initialize result variable: O(1)
   - Iterate through all n elements: O(n)
   - XOR operation for each element: O(1)
   - Return result: O(1)
   
   - Total: O(1) + O(n) * O(1) + O(1) = O(n)

**Hash Table Approach:**
The hash table approach works by counting the occurrences of each number and then finding the one with a count of 1.

1. **Algorithm Structure:**
```javascript
var singleNumber = function(nums) {
    const countMap = new Map();
    
    // Count occurrences
    for (let num of nums) {
        countMap.set(num, (countMap.get(num) || 0) + 1);
    }
    
    // Find the number with count of 1
    for (let [num, count] of countMap) {
        if (count === 1) {
            return num;
        }
    }
};
```

2. **Time Complexity Breakdown:**
   - First loop: O(n) to count all elements
   - Second loop: O(n) to find element with count 1
   - Map operations (get/set): O(1) average case
   
   - Total: O(n) + O(n) = O(n)

**Mathematical Approach:**
The mathematical approach works by using the formula: unique number = 2 * (sum of unique elements) - (sum of all elements).

1. **Algorithm Structure:**
```javascript
var singleNumber = function(nums) {
    const uniqueSet = new Set(nums);
    let uniqueSum = 0;
    let totalSum = 0;
    
    // Sum of unique elements
    for (let num of uniqueSet) {
        uniqueSum += num;
    }
    
    // Sum of all elements
    for (let num of nums) {
        totalSum += num;
    }
    
    // The unique number is: 2*uniqueSum - totalSum
    return 2 * uniqueSum - totalSum;
};
```

2. **Time Complexity Breakdown:**
   - Creating Set from array: O(n)
   - First loop (unique elements): O(n) in worst case (all elements unique)
   - Second loop (all elements): O(n)
   
   - Total: O(n) + O(n) + O(n) = O(n)

**Space Complexity Analysis:**

| Approach | Space Usage | Explanation |
|----------|-------------|-------------|
| **XOR** | O(1) | Only one variable for result |
| **Hash Table** | O(n) | Map stores up to n elements |
| **Mathematical** | O(n) | Set stores up to n elements |

**Space Complexity Details:**

**XOR Approach:**
- Only uses a single variable to store the result: O(1)
- No additional data structures that grow with input size
- Space complexity: O(1)

**Hash Table Approach:**
- Map stores each unique number and its count: O(n) in worst case
- When all elements are unique, map contains n entries
- Space complexity: O(n)

**Mathematical Approach:**
- Set stores each unique number: O(n) in worst case
- When all elements are unique, set contains n entries
- Two integer variables for sums: O(1)
- Space complexity: O(n)

**Practical Performance Characteristics:**
- **XOR**: Most efficient in both time and space, no additional data structures
- **Hash Table**: Uses more memory but conceptually straightforward
- **Mathematical**: Uses more memory and is less intuitive than XOR approach

## Alternative Implementations

**Hash Table Approach (Educational):**
```javascript
var singleNumber = function(nums) {
    const countMap = new Map();
    
    // Count occurrences
    for (let num of nums) {
        countMap.set(num, (countMap.get(num) || 0) + 1);
    }
    
    // Find the number with count of 1
    for (let [num, count] of countMap) {
        if (count === 1) {
            return num;
        }
    }
};
// Time: O(n), Space: O(n)
```

**Mathematical Approach (Using Set):**
```javascript
var singleNumber = function(nums) {
    const uniqueSet = new Set(nums);
    let uniqueSum = 0;
    let totalSum = 0;
    
    // Sum of unique elements
    for (let num of uniqueSet) {
        uniqueSum += num;
    }
    
    // Sum of all elements
    for (let num of nums) {
        totalSum += num;
    }
    
    // The unique number is: 2*uniqueSum - totalSum
    return 2 * uniqueSum - totalSum;
};
// Time: O(n), Space: O(n)
```

## Real-World Applications

**Data Validation:**
```javascript
// Finding missing transaction in duplicate processing systems
function findMissingTransaction(transactions) {
    return transactions.reduce((result, tx) => result ^ tx, 0);
}
```

**Error Detection:**
```javascript
// Simple parity checking in data transmission
function detectSingleError(dataStream) {
    return dataStream.reduce((parity, data) => parity ^ data, 0);
}
```

**Memory-Efficient Counting:**
```javascript
// Tracking unique visitors when most visit twice
function findUniqueVisitor(visits) {
    return visits.reduce((unique, visitor) => unique ^ visitor, 0);
}
```

## Interview Discussion Points

**Technical Concepts:**
- **Bit Manipulation**: Understanding XOR properties and applications
- **Space-Time Tradeoffs**: Comparing different approaches
- **Mathematical Properties**: Leveraging algebraic structures
- **Algorithm Optimization**: Reducing from O(n) space to O(1) space

**Design Decisions:**
- **Why XOR over other approaches?**: Discussing constraints and requirements
- **Edge Case Handling**: How the solution handles boundary conditions
- **Scalability**: Performance with large inputs
- **Readability vs Efficiency**: Trade-offs in implementation choices

**Problem-Solving Patterns:**
- **Pattern Recognition**: Identifying when XOR is applicable
- **Constraint Analysis**: Using problem constraints to guide solution
- **Mathematical Insight**: Leveraging mathematical properties
- **Optimization Techniques**: Reducing space complexity

## Complete Task Summary

### Skills Demonstrated
**Algorithm Design:**
- Bit manipulation techniques
- Space complexity optimization
- Mathematical problem solving
- Linear time algorithms

**Problem-Solving Approach:**
- Constraint-driven solution design
- Multiple approach evaluation
- Mathematical property application
- Optimal solution identification

### Key Computer Science Concepts Covered
- **Bit Manipulation**: XOR operation properties
- **Time Complexity**: Linear O(n) algorithms
- **Space Complexity**: Constant O(1) space usage
- **Mathematical Properties**: Commutative and self-inverse properties

### Interview Readiness Indicators
**Technical Proficiency:**
- Understanding of bit manipulation operations
- Knowledge of time/space complexity analysis
- Ability to optimize solutions based on constraints
- Recognition of mathematical patterns in algorithms

**Problem-Solving Skills:**
- Identifying optimal approaches from multiple options
- Leveraging mathematical properties for efficiency
- Understanding trade-offs between different solutions
- Applying constraints to guide implementation choices

## Conclusion

The Single Number problem elegantly demonstrates how understanding mathematical properties can lead to highly efficient algorithms. The XOR-based solution showcases:

**Core Achievements:**
- Optimal O(n) time and O(1) space complexity
- Elegant use of mathematical properties
- No dependency on additional data structures
- Works for all valid inputs including edge cases

**Key Learning Points:**
- XOR's self-inverse property (a ^ a = 0) is crucial
- XOR's identity property (a ^ 0 = a) preserves the result
- Bit manipulation can provide significant space optimizations
- Mathematical insights often lead to the most elegant solutions

This problem is frequently asked in technical interviews because it tests:
1. Bit manipulation knowledge
2. Algorithm optimization skills
3. Mathematical reasoning ability
4. Understanding of time/space complexity trade-offs

The solution represents a perfect example of how constraints can guide us toward the most efficient approach, making it an excellent learning exercise for algorithmic problem solving.