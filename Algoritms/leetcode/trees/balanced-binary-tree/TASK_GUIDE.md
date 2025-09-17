# Balanced Binary Tree - Complete Guide

## Overview
This guide documents the complete learning journey through implementing a solution to check if a binary tree is height-balanced. This problem demonstrates tree traversal techniques, recursive thinking, and the importance of handling edge cases in data structure problems essential for mastering tree algorithms in technical interviews.

## Task 1: Balanced Binary Tree

### Problem Statement
Given a binary tree, determine if it is height-balanced. A height-balanced binary tree is defined as a binary tree in which the depth of the two subtrees of every node never differs by more than one.

**Function Signature:**
```javascript
function isBalanced(root)
```

### Core Requirements
1. **Tree Traversal**: Implement a traversal strategy to examine all nodes in the tree
2. **Height Calculation**: Determine the height of subtrees efficiently
3. **Balance Check**: Verify that the height difference constraint is satisfied at every node
4. **Edge Case Handling**: Handle empty trees, single nodes, and deeply unbalanced structures
5. **Efficiency**: Achieve optimal time and space complexity

**Expected Behavior:**
```javascript
// Example 1
// Tree: [3,9,20,null,null,15,7]
isBalanced(root)        // → true

// Example 2
// Tree: [1,2,2,3,3,null,null,4,4]
isBalanced(root)        // → false

// Example 3
// Empty tree
isBalanced(null)        // → true
```

### Initial Guiding Questions

**Core Concepts:**
1. What is a balanced binary tree and how is balance defined?
2. How do you calculate the height of a binary tree?
3. What is the relationship between subtree heights and tree balance?
4. How can you efficiently check balance conditions during tree traversal?

**Implementation Strategy:**
1. How would you traverse a binary tree to check balance at each node?
2. What information do you need to track during traversal?
3. How can you avoid redundant calculations when checking subtree heights?
4. What approach would minimize both time and space complexity?

## Solution Analysis

### Your Implementation Approach
The balanced binary tree problem can be solved effectively using a post-order traversal approach:
1. **Post-order Traversal**: Visit left subtree, then right subtree, then current node
2. **Height Calculation**: Calculate subtree heights during traversal
3. **Balance Check**: At each node, check if left and right subtree heights differ by more than one
4. **Early Termination**: Stop traversal early if an unbalanced subtree is found

The key insight is that we need both the balance status and height information from each subtree to make decisions at parent nodes, making this an excellent candidate for a helper function that returns multiple values.

### Time and Space Complexity

#### Detailed Complexity Analysis of Your Implementation

Let's analyze the time and space complexity of the optimal solution in detail:

**Time Complexity Analysis:**

Let T(n) be the time complexity for checking if a tree with n nodes is balanced.

1. **Base Case**: O(1)
   - For a null node, we return immediately with constant time

2. **Recursive Calls**: 
   - We make two recursive calls to check the left and right subtrees
   - Let n₁ and n₂ be the number of nodes in the left and right subtrees respectively
   - Time for left subtree: T(n₁)
   - Time for right subtree: T(n₂)
   - Note that n₁ + n₂ + 1 = n (total nodes)

3. **Current Node Processing**: O(1)
   - Height difference calculation: O(1)
   - Max height calculation: O(1)
   - Object creation: O(1)

**Recurrence Relation:**
T(n) = T(n₁) + T(n₂) + O(1) where n₁ + n₂ + 1 = n

**Solution:**
- In the best case (perfectly balanced tree): T(n) = 2T(n/2) + O(1) = O(n)
- In the worst case (skewed tree): T(n) = T(n-1) + T(0) + O(1) = O(n)
- Therefore, T(n) = O(n) for all cases

**Why O(n) in all cases:**
- Even in the best case, we must visit every node at least once to verify balance
- Even in the worst case, we visit each node exactly once
- No redundant calculations occur with the optimized approach

**Space Complexity Analysis:**

1. **Recursion Stack Space**: 
   - **Best Case (Balanced Tree)**: O(log n) - Recursion depth equals tree height
   - **Worst Case (Skewed Tree)**: O(n) - Recursion depth equals number of nodes
   - **Average Case**: O(log n) for randomly distributed trees

2. **Auxiliary Space**: O(1) per call
   - Small objects created are constant size
   - No additional data structures that grow with input size

3. **Total Space Complexity**:
   - **Best/Average Case**: O(log n) for recursion stack
   - **Worst Case**: O(n) for recursion stack

**Detailed Space Usage Breakdown:**

At any point in the recursion:
- Current call frame: O(1) space
- Recursive call stack: O(depth) space
- Temporary objects: O(1) space per call

## Execution Flow Analysis

### Object-Based Return Approach Execution Flow

For a balanced tree like:
```
    3
   / \
  9  20
    /  \
   15   7
```

| Call Stack Level | Node | Left Subtree | Right Subtree | Processing | Return Value |
|------------------|------|--------------|---------------|------------|--------------|
| Level 3 | 9 (leaf) | null | null | Base case | {balanced: true, height: -1} |
| Level 3 | 15 (leaf) | null | null | Base case | {balanced: true, height: -1} |
| Level 3 | 7 (leaf) | null | null | Base case | {balanced: true, height: -1} |
| Level 2 | 20 | 15 (height: -1) | 7 (height: -1) | heightDiff = 0 ≤ 1 | {balanced: true, height: 0} |
| Level 1 | 3 | 9 (height: -1) | 20 (height: 0) | heightDiff = 1 ≤ 1 | {balanced: true, height: 1} |

**How Post-Order Traversal Works:**
1. **Visit Left Subtree First**: Process all nodes in the left subtree before the current node
2. **Visit Right Subtree Second**: Process all nodes in the right subtree before the current node
3. **Process Current Node Last**: Use information from both subtrees to make decisions
4. **Propagate Information Up**: Return both balance status and height to parent nodes

### Two-Pass Approach Execution Flow (Inefficient)

For the same tree, the two-pass approach would:

1. **First Pass (getHeight)**:
   - For node 3: getHeight(9) + getHeight(20)
   - For node 20: getHeight(15) + getHeight(7)
   - For leaves (9,15,7): Return 0 (base case)

2. **Second Pass (isBalanced)**:
   - For node 3: Check balance + isBalanced(9) + isBalanced(20)
   - For node 20: Check balance + isBalanced(15) + isBalanced(7)
   - For leaves: Return true (base case)

**Why Two-Pass is Inefficient:**
- Each getHeight call traverses the entire subtree
- For node 3, we traverse the left subtree (node 9) in getHeight
- Then we traverse the left subtree again in isBalanced(9)
- This results in O(n²) time complexity for skewed trees

## Alternative Implementations

### 1. Two-Pass Approach (Naive)
This approach calculates height separately from balance checking:

```javascript
function isBalanced(root) {
    if (root === null) return true;
    
    // Calculate heights separately
    const leftHeight = getHeight(root.left);
    const rightHeight = getHeight(root.right);
    
    // Check balance at current node
    if (Math.abs(leftHeight - rightHeight) > 1) {
        return false;
    }
    
    // Recursively check subtrees
    return isBalanced(root.left) && isBalanced(root.right);
}

function getHeight(node) {
    if (node === null) return 0;
    return Math.max(getHeight(node.left), getHeight(node.right)) + 1;
}
```

**Pros:**
- Easy to understand and implement
- Follows the problem definition directly

**Cons:**
- Inefficient with O(n²) time complexity in worst case
- Redundant height calculations

### 2. Single-Pass with Exception Value
Using a special return value to indicate imbalance:

```javascript
function isBalanced(root) {
    const getHeight = function(node) {
        // Base case
        if (node === null) {
            return 0;
        }
        
        // Get heights of subtrees
        const leftHeight = getHeight(node.left);
        const rightHeight = getHeight(node.right);
        
        // If either subtree is unbalanced, or current node is unbalanced
        if (leftHeight === -1 || rightHeight === -1 || Math.abs(leftHeight - rightHeight) > 1) {
            return -1;
        }
        
        // Return height of current node
        return Math.max(leftHeight, rightHeight) + 1;
    };
    
    return getHeight(root) !== -1;
}
```

**Pros:**
- Clean and concise implementation
- Single pass through the tree
- O(n) time complexity

**Cons:**
- Uses a "magic number" (-1) which might be confusing
- Less explicit about what the return value represents

### 3. Object-Based Return (Recommended)
Returning an object with both balance status and height:

```javascript
function isBalanced(root) {
    // Helper function that returns both balance status and height
    const checkBalance = function(node) {
        // Base case: empty node is balanced with height -1
        if (node === null) {
            return { balanced: true, height: -1 };
        }
        
        // Check left subtree
        const leftResult = checkBalance(node.left);
        if (!leftResult.balanced) {
            return { balanced: false, height: 0 };
        }
        
        // Check right subtree
        const rightResult = checkBalance(node.right);
        if (!rightResult.balanced) {
            return { balanced: false, height: 0 };
        }
        
        // Check if current node is balanced
        const heightDiff = Math.abs(leftResult.height - rightResult.height);
        const isNodeBalanced = heightDiff <= 1;
        
        // Calculate current node's height
        const currentHeight = Math.max(leftResult.height, rightResult.height) + 1;
        
        return { balanced: isNodeBalanced, height: currentHeight };
    };
    
    // Return only the balance status
    return checkBalance(root).balanced;
}
```

**Pros:**
- Most explicit and readable
- No magic numbers
- Clear separation of concerns
- Easy to extend with additional information

**Cons:**
- Slightly more verbose
- Creates small objects at each recursive call

## Complexity Analysis Comparison

### Time Complexity Analysis:

| Approach | Best Case | Average Case | Worst Case | Notes |
|----------|-----------|--------------|------------|-------|
| **Two-Pass (Naive)** | O(n) | O(n²) | O(n²) | Redundant height calculations |
| **Single-Pass with Exception** | O(n) | O(n) | O(n) | Optimal single traversal |
| **Object-Based Return** | O(n) | O(n) | O(n) | Optimal single traversal |

### Space Complexity Analysis:

| Approach | Space Usage | Explanation |
|----------|-------------|-------------|
| **Two-Pass (Naive)** | O(h) | Recursion stack for tree traversal |
| **Single-Pass with Exception** | O(h) | Recursion stack for tree traversal |
| **Object-Based Return** | O(h) | Recursion stack + small objects |

Where h is the height of the tree:
- Balanced tree: O(log n)
- Skewed tree: O(n)

### Detailed Complexity Calculations:

**Two-Pass Approach:**
1. For each node, we call getHeight() which traverses its subtree
2. In a balanced tree, getHeight() takes O(log n) time per call
3. We make n such calls (one per node)
4. Total time: O(n log n) for balanced trees, O(n²) for skewed trees

**Single-Pass and Object-Based Approaches:**
1. Each node is visited exactly once
2. Each visit performs constant work (comparisons, max calculations)
3. Total time: O(n) regardless of tree shape

### Comparison of Approaches

**Performance Characteristics:**

1. **Two-Pass Approach**:
   - **Time**: O(n) best case, O(n²) worst case
   - **Space**: O(h) where h is tree height
   - **Readability**: High - straightforward logic
   - **Maintainability**: Medium - clear separation of concerns but inefficient

2. **Single-Pass with Exception**:
   - **Time**: O(n) in all cases
   - **Space**: O(h) where h is tree height
   - **Readability**: Medium - magic number usage
   - **Maintainability**: Medium - compact but uses special values

3. **Object-Based Return**:
   - **Time**: O(n) in all cases
   - **Space**: O(h) where h is tree height
   - **Readability**: High - explicit return values
   - **Maintainability**: High - clear intent and extensible

**Why Object-Based is Recommended:**
- **Explicit Intent**: No magic numbers, clear return value meaning
- **Extensibility**: Easy to add more information if needed
- **Debugging**: Easier to debug with named return values
- **Consistency**: Follows functional programming principles

## Key Learning Points

1. **Post-Order Traversal**: This problem demonstrates the power of post-order traversal where we process children before the parent
2. **Information Combination**: Understanding how to combine information from subtrees to make decisions at parent nodes
3. **Early Termination**: Recognizing when we can stop computation early for efficiency
4. **Trade-off Analysis**: Comparing multiple approaches and understanding their trade-offs
5. **Return Value Design**: Considering how to structure return values for clarity and efficiency

## Common Pitfalls

1. **Redundant Calculations**: Recalculating subtree heights multiple times instead of passing information up
2. **Incorrect Base Cases**: Not properly handling null nodes or edge cases
3. **Height Definition Confusion**: Confusing height definitions (some count nodes, others count edges)
4. **Off-by-One Errors**: Incorrectly calculating height differences
5. **Missing Early Termination**: Continuing computation even after finding an unbalanced subtree

## When to Use This Approach

This approach is ideal when:
- Checking structural properties of trees that depend on subtree characteristics
- Needing to combine information from multiple subtrees
- Working with problems that benefit from post-order traversal
- Interview settings where code clarity and efficiency are both important

It's less suitable when:
- A simpler approach with acceptable complexity is sufficient
- Memory is extremely constrained (though the difference is minimal)

## Comparison with Other Tree Algorithms

| Algorithm | Time Complexity | Space Complexity | Key Insight |
|----------|----------------|------------------|-------------|
| **Balanced Binary Tree** | O(n) | O(h) | Post-order with multi-value return |
| **Same Tree** | O(min(m,n)) | O(min(m,n)) | Structural & value comparison |
| **Symmetric Tree** | O(n) | O(n) | Mirror comparison |
| **Path Sum** | O(n) | O(n) | Accumulative sum tracking |

Now that you've set up the balanced binary tree problem, you can start working on your implementation in the task/task.js file. 

Think about the guiding questions in START_TASK.md and consider how post-order traversal with information combination might help solve this problem efficiently. The key insight is to calculate heights and check balance conditions simultaneously during tree traversal.

When you're ready, implement your solution in task/task.js and test it against the provided test cases. Once you've completed your implementation, I can help you analyze it and provide feedback following our mentorship approach.

Some key things to consider as you work on this problem:
1. How will you traverse the tree to check balance at each node?
2. What information do you need to pass up from child nodes to parent nodes?
3. How can you optimize your solution to avoid redundant calculations?

Take your time and try to work through it step by step. When you're ready to discuss your approach or need some hints, just let me know!