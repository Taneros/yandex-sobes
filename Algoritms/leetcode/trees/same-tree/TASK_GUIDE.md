# Same Tree - Complete Guide

## Overview
This guide documents the complete learning journey through implementing a solution to check if two binary trees are the same. This problem demonstrates tree traversal techniques, recursive thinking, and the importance of handling edge cases in data structure problems essential for mastering tree algorithms in technical interviews.

## Task 1: Same Tree

### Problem Statement
Given the roots of two binary trees p and q, write a function to check if they are the same or not. Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.

**Function Signature:**
```javascript
function isSameTree(p, q)
```

### Core Requirements
1. **Tree Traversal**: Implement a traversal strategy to compare nodes in both trees
2. **Structural Comparison**: Verify that both trees have identical structures
3. **Value Comparison**: Ensure corresponding nodes have the same values
4. **Edge Case Handling**: Handle empty trees, single nodes, and mismatched structures
5. **Efficiency**: Achieve optimal time and space complexity

**Expected Behavior:**
```javascript
// Example 1
// p = [1,2,3], q = [1,2,3]
isSameTree(p, q)        // → true

// Example 2
// p = [1,2], q = [1,null,2]
isSameTree(p, q)        // → false

// Example 3
// p = [1,2,1], q = [1,1,2]
isSameTree(p, q)        // → false
```

### Initial Guiding Questions

**Core Concepts:**
1. What is a binary tree and how is it typically represented in code?
2. What does it mean for two binary trees to be "the same"?
3. How can you traverse a binary tree to compare its structure and values?
4. What are the base cases when comparing two trees recursively?

**Implementation Strategy:**
1. How would you approach comparing two trees node by node?
2. What conditions need to be checked at each node during the comparison?
3. How do you handle the case where one tree has a node but the other doesn't?
4. What traversal pattern (preorder, inorder, postorder) would be most appropriate here?

## Solution Analysis

### Your Implementation Approach
The "Same Tree" problem can be solved elegantly using a recursive approach:
1. **Base Cases**: Handle scenarios where one or both nodes are null
2. **Value Comparison**: Check if current nodes have the same value
3. **Recursive Calls**: Recursively compare left and right subtrees
4. **Combine Results**: Return true only if all comparisons are true

The key insight is that two trees are the same if:
- Both roots are null, OR
- Both roots are non-null, have the same value, and both left and right subtrees are the same

### Time and Space Complexity
- **Time Complexity**: O(min(m, n)) where m and n are the number of nodes in the two trees
  - In the worst case, we need to visit all nodes in the smaller tree
  - We stop as soon as we find a difference
- **Space Complexity**: O(min(m, n)) for the recursion stack
  - The maximum depth of the recursion stack is the height of the smaller tree
  - In the worst case (skewed tree), this could be min(m, n)
  - In the best case (balanced tree), this would be O(log(min(m, n)))

## Feedback on Your Implementations

You've implemented three different approaches to solve the "Same Tree" problem, which demonstrates a solid understanding of both recursive and iterative techniques. Let's analyze each implementation in detail:

### 1. Recursive Approach (isSameTree)
```javascript
var isSameTree = function(p, q) {
    if(p == null && q == null) {
      return true
    }
    
    if(p == null || q == null) {
      return false
    }
    
    if(p.val !== q.val) {
      return false
    }

    const left_subtrees = isSameTree(p.left, q.left)
    const right_subtrees = isSameTree(p.right, q.right)

    return left_subtrees && right_subtrees
};
```

**Strengths:**
1. **Correct Logic**: Your implementation correctly handles all the base cases and recursive steps
2. **Clean Structure**: The code is well-structured and easy to follow
3. **Proper Base Cases**: You correctly handle null nodes and value comparisons
4. **Efficient**: Uses short-circuit evaluation with the `&&` operator

**Areas for Improvement:**
1. **Strict Equality**: Consider using `===` instead of `==` for comparisons to avoid type coercion
2. **Variable Naming**: More descriptive variable names could improve readability (e.g., `leftSubtrees` instead of `left_subtrees`)

### 2. Iterative Approach with Array Queue (isSameTree2)
```javascript
var isSameTree2 = function(p, q) {
  const queue = [[p,q]]
 
  
  while (queue.length > 0) {
    
    const [curr_p, curr_q] = queue.shift()

    if(curr_p == null && curr_q == null) {
      break
    }
    
    if(curr_p == null || curr_q == null) {
      return false
    }
    
    if(curr_p.val !== curr_q.val) {
      return false
    }


    queue.push([curr_p.left, curr_q.left])
    queue.push([curr_p.right, curr_q.right])
  }


  return true
};
```

**Issues Found:**
1. **Logic Error**: The `break` statement when both nodes are null will exit the entire loop instead of just moving to the next pair
2. **Performance Issue**: Using `queue.shift()` on arrays has O(n) time complexity, making this approach less efficient
3. **Incomplete Check**: The loop condition and exit logic need adjustment

**Corrected Version:**
```javascript
var isSameTree2 = function(p, q) {
  const queue = [[p, q]];
  
  while (queue.length > 0) {
    const [curr_p, curr_q] = queue.shift();

    // If both are null, continue to next pair
    if (curr_p === null && curr_q === null) {
      continue;
    }
    
    // If one is null or values don't match, trees are different
    if (curr_p === null || curr_q === null || curr_p.val !== curr_q.val) {
      return false;
    }

    // Add children to queue for comparison
    queue.push([curr_p.left, curr_q.left]);
    queue.push([curr_p.right, curr_q.right]);
  }

  return true;
};
```

### 3. Iterative Approach with Custom Queue (isSameTree3)
```javascript
var isSameTree3 = function(p, q) {
  const queue = new Queue()
  queue.enqueue([p, q])

  while(!queue.isEmpty()) {
    const [curr_p, curr_q] = queue.dequeue()

    if(curr_p == null && curr_q == null ) {
      continue
    }

    if( curr_p == null || curr_q == null) {
      return false
    }

    if(curr_p.val !== curr_q.val) {
      return false
    }

    queue.enqueue([curr_p.left, curr_q.left])
    queue.enqueue([curr_p.right, curr_q.right])

  }

  return true
}
```

**Strengths:**
1. **Correct Logic**: This implementation correctly handles all cases
2. **Efficient Queue**: Using a proper queue implementation with O(1) enqueue/dequeue operations
3. **Proper Continuation**: Uses `continue` correctly when both nodes are null

**Areas for Improvement:**
1. **Strict Equality**: Consider using `===` instead of `==` for comparisons
2. **Consistency**: Maintain consistent coding style with the other implementations

## Reference Solution Comparison

The reference solution is very similar to your first implementation but with some minor differences:

```javascript
var isSameTree = function(p, q) {
    // Base cases
    // If both nodes are null, they are the same
    if (p === null && q === null) {
        return true;
    }
    
    // If one is null and the other is not, they are different
    if (p === null || q === null) {
        return false;
    }
    
    // If the values are different, they are different
    if (p.val !== q.val) {
        return false;
    }
    
    // Recursively check left and right subtrees
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
};
```

**Key Differences:**
1. **Comments**: More detailed comments explaining each step
2. **Strict Equality**: Uses `===` for comparisons
3. **Code Structure**: Slightly more verbose but clearer in intent

## Alternative Implementations

### 1. Preorder Traversal Comparison
This approach serializes both trees and compares their traversals:

```javascript
var isSameTree = function(p, q) {
    const serialize = (root) => {
        if (root === null) return "null";
        return root.val + "," + serialize(root.left) + "," + serialize(root.right);
    };
    
    return serialize(p) === serialize(q);
};
```

**Pros:**
- Elegant and concise
- Easy to understand

**Cons:**
- Uses extra space for string serialization
- Less efficient due to string operations

### 2. Iterative with Two Separate Queues
```javascript
var isSameTree = function(p, q) {
    const queueP = [p];
    const queueQ = [q];
    
    while (queueP.length > 0 && queueQ.length > 0) {
        const nodeP = queueP.shift();
        const nodeQ = queueQ.shift();
        
        if (nodeP === null && nodeQ === null) continue;
        if (nodeP === null || nodeQ === null) return false;
        if (nodeP.val !== nodeQ.val) return false;
        
        queueP.push(nodeP.left);
        queueP.push(nodeP.right);
        queueQ.push(nodeQ.left);
        queueQ.push(nodeQ.right);
    }
    
    return queueP.length === 0 && queueQ.length === 0;
};
```

### 3. Using JSON Serialization (Simple but not recommended for interviews)
```javascript
var isSameTree = function(p, q) {
    return JSON.stringify(p) === JSON.stringify(q);
};
```

**Note**: This is not recommended for interviews as it's more of a "trick" than a demonstration of understanding tree algorithms.

## Complexity Analysis Comparison

### Time Complexity Analysis:

| Approach | Best Case | Average Case | Worst Case | Notes |
|----------|-----------|--------------|------------|-------|
| **Recursive Approach** | O(1) | O(min(m,n)) | O(min(m,n)) | When trees differ at root |
| **Iterative with Array Queue** | O(1) | O(min(m,n)²) | O(min(m,n)²) | Due to shift() operation |
| **Iterative with Custom Queue** | O(1) | O(min(m,n)) | O(min(m,n)) | Efficient queue operations |

### Detailed Time Complexity Breakdown:

**Recursive Approach:**
1. **Base Cases**: O(1) - Simple null checks
2. **Value Comparison**: O(1) - Direct value comparison
3. **Recursive Calls**: T(m,n) = T(m-1,n-1) + O(1) - Each call processes one node pair
4. **Logical Combination**: O(1) - AND operation on boolean results
5. **Total Time Complexity**: O(min(m,n)) - Visit each node in smaller tree once

**Iterative with Array Queue:**
1. **Queue Operations**: O(n) for each shift() due to array reindexing
2. **Node Processing**: O(1) per node
3. **Total Time Complexity**: O(min(m,n)²) - Due to inefficient queue operations

**Iterative with Custom Queue:**
1. **Queue Operations**: O(1) for enqueue/dequeue with proper implementation
2. **Node Processing**: O(1) per node
3. **Total Time Complexity**: O(min(m,n)) - Efficient queue operations

### Space Complexity Analysis:

| Approach | Space Usage | Explanation |
|----------|-------------|-------------|
| **Recursive Approach** | O(min(m,n)) | Recursion stack depth |
| **Iterative with Array Queue** | O(min(m,n)) | Array storage for node pairs |
| **Iterative with Custom Queue** | O(min(m,n)) | Queue storage for node pairs |

### Space Complexity Details:

**Recursive Approach:**
- Recursion stack: O(min(m,n)) - Maximum depth equals height of smaller tree
- In balanced trees: O(log(min(m,n)))
- In skewed trees: O(min(m,n))
- Local variables: O(1) per call

**Iterative Approaches:**
- Queue storage: O(min(m,n)) - Stores node pairs to process
- In balanced trees: O(width at widest level)
- In skewed trees: O(1) to O(min(m,n))

### Detailed Complexity Calculations for Your Implementations:

#### Your Recursive Implementation (isSameTree):
Let T(m,n) be the time complexity where m and n are the number of nodes in trees p and q respectively.

**Base Cases Analysis:**
1. When p === null && q === null: O(1) - Direct return
2. When p === null || q === null: O(1) - Direct return
3. When p.val !== q.val: O(1) - Direct return

**Recursive Cases:**
T(m,n) = T(m.left, n.left) + T(m.right, n.right) + O(1)

**Recurrence Relation:**
- At each step, we reduce the problem size by processing one node from each tree
- In the worst case, we process min(m,n) nodes
- Each node processing takes O(1) time
- Therefore, T(m,n) = O(min(m,n))

**Space Complexity Analysis:**
- The recursion depth is bounded by the height of the smaller tree
- In the worst case (completely unbalanced tree), height = min(m,n)
- In the best case (balanced tree), height = log(min(m,n))
- Therefore, space complexity = O(min(m,n))

#### Your Iterative Implementation with Array Queue (isSameTree2):
**Time Complexity:**
1. Each queue.shift() operation takes O(k) time where k is the current queue size
2. In the worst case, we perform min(m,n) shift operations
3. The total time is the sum of operations: Σ(k=1 to min(m,n)) k = O(min(m,n)²)

**Space Complexity:**
- Queue storage holds at most min(m,n) node pairs
- Therefore, space complexity = O(min(m,n))

#### Your Iterative Implementation with Custom Queue (isSameTree3):
**Time Complexity:**
1. Each enqueue/dequeue operation takes O(1) time with proper queue implementation
2. We perform min(m,n) operations
3. Therefore, time complexity = O(min(m,n))

**Space Complexity:**
- Queue storage holds at most min(m,n) node pairs
- Therefore, space complexity = O(min(m,n))

### Practical Performance Characteristics:
- **Time Efficiency**: Recursive approach is generally fastest for this problem
- **Space Efficiency**: All approaches use similar space, but recursion has stack overhead
- **Readability**: Recursive approach is most intuitive and readable
- **Interview Preference**: Recursive solution is typically preferred in interviews

## Key Learning Points

1. **Multiple Approaches**: You've correctly identified that tree problems can be solved both recursively and iteratively

2. **Base Case Handling**: Your recursive solution properly handles all base cases

3. **Data Structure Choice**: Your third implementation shows understanding that the choice of data structure affects performance

4. **Edge Cases**: Your test cases cover all important edge cases

5. **Performance Awareness**: Understanding that Array.shift() is O(n) while proper queue operations are O(1)

## Common Pitfalls

1. **Null Pointer Exceptions**: Not properly checking for null nodes before accessing their properties.

2. **Incomplete Base Cases**: Missing some of the base case conditions, leading to incorrect results.

3. **Value Comparison Errors**: Forgetting to compare node values or comparing them incorrectly.

4. **Logic Combination Errors**: Incorrectly combining the results of recursive calls (using OR instead of AND).

5. **Inefficient Traversal**: Not stopping early when a difference is found, leading to unnecessary computation.

6. **Queue Implementation Issues**: Using Array.shift() instead of proper queue implementations for iterative solutions.

7. **Loop Control Errors**: Using break instead of continue when both nodes are null in iterative approaches.

## When to Use This Approach

This recursive approach is ideal when:
- Comparing tree structures and values
- Working with problems that require examining all nodes in a tree
- The problem naturally breaks down into subproblems on subtrees
- An elegant, readable solution is preferred over iterative approaches

It's less suitable when:
- Memory is extremely constrained (due to recursion stack)
- The trees are very deep (risk of stack overflow)
- An iterative solution is specifically required

## Comparison with Other Tree Algorithms

| Algorithm | Time Complexity | Space Complexity | Key Insight |
|----------|----------------|------------------|-------------|
| **Same Tree** | O(min(m,n)) | O(min(m,n)) | Structural & value comparison |
| **Symmetric Tree** | O(n) | O(n) | Mirror comparison |
| **Balanced Tree Check** | O(n) | O(n) | Height comparison |
| **Path Sum** | O(n) | O(n) | Accumulative sum tracking |

Now that you've set up the "Same Tree" problem, you can start working on your implementation in the task/task.js file. 

Think about the guiding questions in START_TASK.md and consider how recursive traversal with proper base cases might help solve this problem efficiently. The key insight is to compare nodes directly and recursively check their subtrees.

When you're ready, implement your solution in task/task.js and test it against the provided test cases. Once you've completed your implementation, I can help you analyze it and provide feedback following our mentorship approach.

Some key things to consider as you work on this problem:
1. What are the base cases you need to handle?
2. How do you compare the current nodes?
3. How do you combine the results of comparing subtrees?
4. How do you handle edge cases like empty trees?

Take your time and try to work through it step by step. When you're ready to discuss your approach or need some hints, just let me know!