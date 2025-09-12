/**
Given the head of a singly linked list, reverse the list, and return the reversed list.

 

Example 1:


Input: head = [1,2,3,4,5]
Output: [5,4,3,2,1]
Example 2:


Input: head = [1,2]
Output: [2,1]
Example 3:

Input: head = []
Output: []
 

Constraints:

The number of nodes in the list is the range [0, 5000].
-5000 <= Node.val <= 5000
 

Follow up: A linked list can be reversed either iteratively or recursively. Could you implement both?



i: head


e: [] => []

condition:

implementation:

  // two pointer

  prev = null

  curr = head

  next = null

  while curr is not null

    next = curr.next

    curr.next = prev

    prev = curr


return prev

o: reversed 


 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseList = function(head) {
    let prev = null
    let next = null
    let curr = head


    while(curr !== null) {
      next = curr.next

      curr.next = prev

      prev = curr

      curr = next

    }

    return prev


};

// Test Cases:
// Normal Test Scenarios:
// Basic reverse with multiple nodes
console.log("Testing basic reverse with multiple nodes...");
const list1 = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
const result1 = reverseList(list1);
const expected1 = new ListNode(5, new ListNode(4, new ListNode(3, new ListNode(2, new ListNode(1)))));
console.log("Result:", JSON.stringify(result1));
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic reverse test failed");
console.log("Basic reverse test passed!");

// Reverse with two nodes
console.log("Testing reverse with two nodes...");
const list2 = new ListNode(1, new ListNode(2));
const result2 = reverseList(list2);
const expected2 = new ListNode(2, new ListNode(1));
console.log("Result:", JSON.stringify(result2));
console.assert(JSON.stringify(result2) === JSON.stringify(expected2), "Two nodes reverse test failed");
console.log("Two nodes reverse test passed!");

// Reverse with single node
console.log("Testing reverse with single node...");
const list3 = new ListNode(1);
const result3 = reverseList(list3);
const expected3 = new ListNode(1);
console.log("Result:", JSON.stringify(result3));
console.assert(JSON.stringify(result3) === JSON.stringify(expected3), "Single node reverse test failed");
console.log("Single node reverse test passed!");

// Critical Test Scenarios:
// Empty list
console.log("Testing empty list...");
console.assert(reverseList(null) === null, "Empty list test failed");
console.log("Empty list test passed!");

// Performance test with longer list
console.log("Testing performance with longer list...");
function createLongList(length) {
  if (length === 0) return null;
  const head = new ListNode(0);
  let current = head;
  for (let i = 1; i < length; i++) {
    current.next = new ListNode(i);
    current = current.next;
  }
  return head;
}

const longList = createLongList(1000);
const reversedLongList = reverseList(longList);
// Just verify it doesn't crash and returns a valid list
console.assert(reversedLongList !== null, "Performance test failed");
console.log("Performance test passed!");
