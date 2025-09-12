/**
Given head, the head of a linked list, determine if the linked list has a cycle in it.

There is a cycle in a linked list if there is some node in the list that can be reached again by continuously following the next pointer. Internally, pos is used to denote the index of the node that tail's next pointer is connected to. Note that pos is not passed as a parameter.

Return true if there is a cycle in the linked list. Otherwise, return false.

Example 1:
image
Input: head = [3,2,0,-4], pos = 1
Output: true
Explanation: There is a cycle in the linked list, where the tail connects to the 1st node (0-indexed).

Example 2:
image
Input: head = [1,2], pos = 0
Output: true
Explanation: There is a cycle in the linked list, where the tail connects to the 0th node.

Example 3:
image
Input: head = [1], pos = -1
Output: false
Explanation: There is no cycle in the linked list.

Constraints:
- The number of the nodes in the list is in the range [0, 10^4].
- -10^5 <= Node.val <= 10^5
- pos is -1 or a valid index in the linked-list.

Follow up: Can you solve it using O(1) (i.e. constant) memory?


sol:


i: head

condition: loop => false

  slow === fast => true  else => false


  while fase != null 


o: boolean


*/

/**
 * Definition for singly-linked list.
 * function ListNode(val) {
 *     this.val = val;
 *     this.next = null;
 * }
 */

/**
 * @param {ListNode} head
 * @return {boolean}
 */
var hasCycle = function (head) {
  if (!head || !head.next) {
    return false;
  }

  let slow = head;
  let fast = head;


  while (fast !== null && fast.next !== null) {

    slow = slow.next

    fast = fast.next.next

    if (slow === fast.next) {
      return true
    }



  }

  return false
};


// Test Cases:
// Normal Test Scenarios:
// No cycle in list
console.log("Testing no cycle in list...");
const list1 = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
const result1 = hasCycle(list1);
console.log("Result:", result1);
console.assert(result1 === false, "No cycle test failed");
console.log("No cycle test passed!");

// Critical Test Scenarios:
// Empty list
console.log("Testing empty list...");
console.assert(hasCycle(null) === false, "Empty list test failed");
console.log("Empty list test passed!");

// Single node without cycle
console.log("Testing single node without cycle...");
const singleNode = new ListNode(1);
console.assert(hasCycle(singleNode) === false, "Single node without cycle test failed");
console.log("Single node without cycle test passed!");

// Single node with self-cycle
console.log("Testing single node with self-cycle...");
const selfCycleNode = new ListNode(1);
selfCycleNode.next = selfCycleNode;
console.assert(hasCycle(selfCycleNode) === true, "Single node with self-cycle test failed");
console.log("Single node with self-cycle test passed!");

// Two nodes with cycle
console.log("Testing two nodes with cycle...");
const node1 = new ListNode(1);
const node2 = new ListNode(2);
node1.next = node2;
node2.next = node1;
console.assert(hasCycle(node1) === true, "Two nodes with cycle test failed");
console.log("Two nodes with cycle test passed!");

// Longer list with cycle at end
console.log("Testing longer list with cycle at end...");
const head = new ListNode(1);
const nodeB = new ListNode(2);
const nodeC = new ListNode(3);
const nodeD = new ListNode(4);
head.next = nodeB;
nodeB.next = nodeC;
nodeC.next = nodeD;
nodeD.next = nodeB; // Cycle: D points back to B
console.assert(hasCycle(head) === true, "Longer list with cycle test failed");
console.log("Longer list with cycle test passed!");

// Longer list without cycle
console.log("Testing longer list without cycle...");
const longList = new ListNode(1);
let current = longList;
for (let i = 2; i <= 100; i++) {
  current.next = new ListNode(i);
  current = current.next;
}
console.assert(hasCycle(longList) === false, "Longer list without cycle test failed");
console.log("Longer list without cycle test passed!");
