/**
 * Same Tree
 * 
 * Given the roots of two binary trees p and q, write a function to check if they are the same or not.
 * Two binary trees are considered the same if they are structurally identical, and the nodes have the same value.
 * 
 * Examples:
 * Input: p = [1,2,3], q = [1,2,3]
 * Output: true
 * 
 * Input: p = [1,2], q = [1,null,2]
 * Output: false
 * 
 * Input: p = [1,2,1], q = [1,1,2]
 * Output: false
 * 
 * Constraints:
 * - The number of nodes in both trees is in the range [0, 100].
 * - -10^4 <= Node.val <= 10^4
 */

const TreeNode = require('../../TreeNode');

/**
 * Check if two binary trees are the same
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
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

// Test cases for verification
console.log("Testing basic cases...");

// Test case 1: Same trees
const p1 = new TreeNode(1);
p1.left = new TreeNode(2);
p1.right = new TreeNode(3);

const q1 = new TreeNode(1);
q1.left = new TreeNode(2);
q1.right = new TreeNode(3);

const result1 = isSameTree(p1, q1);
const expected1 = true;
console.log("Test 1 - Same trees:", result1);
console.assert(result1 === expected1, "Test case 1 failed");
console.log("Test case 1 passed!");

// Test case 2: Different structure
const p2 = new TreeNode(1);
p2.left = new TreeNode(2);

const q2 = new TreeNode(1);
q2.left = null;
q2.right = new TreeNode(2);

const result2 = isSameTree(p2, q2);
const expected2 = false;
console.log("Test 2 - Different structure:", result2);
console.assert(result2 === expected2, "Test case 2 failed");
console.log("Test case 2 passed!");

// Test case 3: Same structure, different values
const p3 = new TreeNode(1);
p3.left = new TreeNode(2);
p3.right = new TreeNode(1);

const q3 = new TreeNode(1);
q3.left = new TreeNode(1);
q3.right = new TreeNode(2);

const result3 = isSameTree(p3, q3);
const expected3 = false;
console.log("Test 3 - Same structure, different values:", result3);
console.assert(result3 === expected3, "Test case 3 failed");
console.log("Test case 3 passed!");

console.log("Testing edge cases...");

// Test case 4: Both empty trees
const result4 = isSameTree(null, null);
const expected4 = true;
console.log("Test 4 - Both empty trees:", result4);
console.assert(result4 === expected4, "Test case 4 failed");
console.log("Test case 4 passed!");

// Test case 5: One empty, one not
const p5 = new TreeNode(1);
const result5 = isSameTree(p5, null);
const expected5 = false;
console.log("Test 5 - One empty, one not:", result5);
console.assert(result5 === expected5, "Test case 5 failed");
console.log("Test case 5 passed!");

// Test case 6: Single node trees with same value
const p6 = new TreeNode(1);
const q6 = new TreeNode(1);
const result6 = isSameTree(p6, q6);
const expected6 = true;
console.log("Test 6 - Single node trees with same value:", result6);
console.assert(result6 === expected6, "Test case 6 failed");
console.log("Test case 6 passed!");

// Test case 7: Single node trees with different values
const p7 = new TreeNode(1);
const q7 = new TreeNode(2);
const result7 = isSameTree(p7, q7);
const expected7 = false;
console.log("Test 7 - Single node trees with different values:", result7);
console.assert(result7 === expected7, "Test case 7 failed");
console.log("Test case 7 passed!");