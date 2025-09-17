/**
 * Balanced Binary Tree
 * 
 * Given a binary tree, determine if it is height-balanced.
 * A height-balanced binary tree is defined as a binary tree in which 
 * the depth of the two subtrees of every node never differs by more than one.
 * 
 * Examples:
 * Example 1:
 * Input: root = [3,9,20,null,null,15,7]
 * Output: true
 * 
 * Example 2:
 * Input: root = [1,2,2,3,3,null,null,4,4]
 * Output: false
 * 
 * Example 3:
 * Input: root = []
 * Output: true
 * 
 * Constraints:
 * The number of nodes in the tree is in the range [0, 5000].
 * -10^4 <= Node.val <= 10^4
 */

// Import TreeNode class
const { TreeNode } = require('../../TreeNode');

/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isBalanced = function(root) {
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
};

// Alternative implementation using negative heights to indicate imbalance
var isBalancedAlternative = function(root) {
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
};

// Test cases for verification
console.log("Testing basic cases...");

// Test case 1: Balanced tree
//     3
//    / \
//   9  20
//     /  \
//    15   7
const root1 = new TreeNode(3);
root1.left = new TreeNode(9);
root1.right = new TreeNode(20);
root1.right.left = new TreeNode(15);
root1.right.right = new TreeNode(7);
const result1 = isBalanced(root1);
const expected1 = true;
console.log("Result:", result1);
console.assert(result1 === expected1, "Basic test case 1 failed");
console.log("Basic test case 1 passed!");

// Test case 2: Unbalanced tree
//        1
//       / \
//      2   2
//     / \
//    3   3
//   / \
//  4   4
const root2 = new TreeNode(1);
root2.left = new TreeNode(2);
root2.right = new TreeNode(2);
root2.left.left = new TreeNode(3);
root2.left.right = new TreeNode(3);
root2.left.left.left = new TreeNode(4);
root2.left.left.right = new TreeNode(4);
const result2 = isBalanced(root2);
const expected2 = false;
console.log("Result:", result2);
console.assert(result2 === expected2, "Basic test case 2 failed");
console.log("Basic test case 2 passed!");

// Test case 3: Empty tree
const root3 = null;
const result3 = isBalanced(root3);
const expected3 = true;
console.log("Result:", result3);
console.assert(result3 === expected3, "Edge case 1 failed");
console.log("Edge case 1 passed!");

// Test case 4: Single node
const root4 = new TreeNode(1);
const result4 = isBalanced(root4);
const expected4 = true;
console.log("Result:", result4);
console.assert(result4 === expected4, "Edge case 2 failed");
console.log("Edge case 2 passed!");

console.log("All test cases completed!");