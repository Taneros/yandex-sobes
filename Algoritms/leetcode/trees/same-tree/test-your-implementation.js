const TreeNode = require('../TreeNode');

// Import your implementations
const taskFile = require('./task/task');

// Test cases
console.log("Testing all three implementations...\n");

// Test case 1: Same trees
const p1 = new TreeNode(1);
p1.left = new TreeNode(2);
p1.right = new TreeNode(3);

const q1 = new TreeNode(1);
q1.left = new TreeNode(2);
q1.right = new TreeNode(3);

console.log("Test 1 - Same trees [1,2,3] vs [1,2,3]:");
console.log("Recursive approach:", taskFile.isSameTree(p1, q1));
console.log("Iterative with array queue:", taskFile.isSameTree2(p1, q1));
console.log("Iterative with custom queue:", taskFile.isSameTree3(p1, q1));
console.log("---");

// Test case 2: Different structure
const p2 = new TreeNode(1);
p2.left = new TreeNode(2);

const q2 = new TreeNode(1);
q2.left = null;
q2.right = new TreeNode(2);

console.log("Test 2 - Different structure [1,2] vs [1,null,2]:");
console.log("Recursive approach:", taskFile.isSameTree(p2, q2));
console.log("Iterative with array queue:", taskFile.isSameTree2(p2, q2));
console.log("Iterative with custom queue:", taskFile.isSameTree3(p2, q2));
console.log("---");

// Test case 3: Same structure, different values
const p3 = new TreeNode(1);
p3.left = new TreeNode(2);
p3.right = new TreeNode(1);

const q3 = new TreeNode(1);
q3.left = new TreeNode(1);
q3.right = new TreeNode(2);

console.log("Test 3 - Same structure, different values [1,2,1] vs [1,1,2]:");
console.log("Recursive approach:", taskFile.isSameTree(p3, q3));
console.log("Iterative with array queue:", taskFile.isSameTree2(p3, q3));
console.log("Iterative with custom queue:", taskFile.isSameTree3(p3, q3));
console.log("---");

// Test case 4: Both empty trees
console.log("Test 4 - Both empty trees:");
console.log("Recursive approach:", taskFile.isSameTree(null, null));
console.log("Iterative with array queue:", taskFile.isSameTree2(null, null));
console.log("Iterative with custom queue:", taskFile.isSameTree3(null, null));
console.log("---");

// Test case 5: One empty, one not
const p5 = new TreeNode(1);

console.log("Test 5 - One empty, one not:");
console.log("Recursive approach:", taskFile.isSameTree(p5, null));
console.log("Iterative with array queue:", taskFile.isSameTree2(p5, null));
console.log("Iterative with custom queue:", taskFile.isSameTree3(p5, null));
console.log("---");