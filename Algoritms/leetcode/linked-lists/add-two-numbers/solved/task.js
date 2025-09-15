/**
 * 

You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.

You may assume the two numbers do not contain any leading zero, except the number 0 itself.

 

Example 1:


Input: l1 = [2,4,3], l2 = [5,6,4]
Output: [7,0,8]
Explanation: 342 + 465 = 807.
Example 2:

Input: l1 = [0], l2 = [0]
Output: [0]
Example 3:

Input: l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]
Output: [8,9,9,9,0,0,0,1]
 

Constraints:

The number of nodes in each linked list is in the range [1, 100].
0 <= Node.val <= 9
It is guaranteed that the list represents a number that does not have leading zeros.


my olution

[2,4,3] 

[5,6,4]

loop 0

    2

    5

    7

    carry = 7/10

    dummy.next = sum % 10

loop 1

    4


 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
  const dummy = new ListNode(-Infinity)
  tail = dummy
  
  let carry = 0

  while (l1 !== null || l2 !== null || carry !==0 ) {
    let sum = carry

    if(l1 !== null) {
      sum += l1.val
      l1 = l1.next
    } 
    
    if(l2 !== null) {
      sum += l2.val
      l2 = l2.next
    } 

    carry = Math.floor(sum / 10)

    tail.next = new ListNode(sum % 10)

    tail = tail.next
  }

  return dummy.next
};

// ListNode constructor for testing
function ListNode(val, next) {
    this.val = (val===undefined ? 0 : val)
    this.next = (next===undefined ? null : next)
}

// Test Cases:
// Normal Test Scenarios:
// Basic addition without carry
console.log("Testing basic addition without carry...");
const l1 = new ListNode(2, new ListNode(4, new ListNode(3)));
const l2 = new ListNode(5, new ListNode(6, new ListNode(4)));
const result1 = addTwoNumbers(l1, l2);
const expected1 = new ListNode(7, new ListNode(0, new ListNode(8)));
console.log("Result:", JSON.stringify(result1));
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic addition test failed");
console.log("Basic addition test passed!");

// Addition with carry
console.log("Testing addition with carry...");
const l3 = new ListNode(9, new ListNode(9, new ListNode(9)));
const l4 = new ListNode(9, new ListNode(9));
const result2 = addTwoNumbers(l3, l4);
const expected2 = new ListNode(8, new ListNode(9, new ListNode(0, new ListNode(1))));
console.log("Result:", JSON.stringify(result2));
console.assert(JSON.stringify(result2) === JSON.stringify(expected2), "Addition with carry test failed");
console.log("Addition with carry test passed!");

// Different length numbers
console.log("Testing different length numbers...");
const l5 = new ListNode(1, new ListNode(8));
const l6 = new ListNode(0);
const result3 = addTwoNumbers(l5, l6);
const expected3 = new ListNode(1, new ListNode(8));
console.log("Result:", JSON.stringify(result3));
console.assert(JSON.stringify(result3) === JSON.stringify(expected3), "Different length numbers test failed");
console.log("Different length numbers test passed!");

// Zero addition
console.log("Testing zero addition...");
const l7 = new ListNode(0);
const l8 = new ListNode(0);
const result4 = addTwoNumbers(l7, l8);
const expected4 = new ListNode(0);
console.log("Result:", JSON.stringify(result4));
console.assert(JSON.stringify(result4) === JSON.stringify(expected4), "Zero addition test failed");
console.log("Zero addition test passed!");

// Critical Test Scenarios:
// Single digit numbers
console.log("Testing single digit numbers...");
const l9 = new ListNode(5);
const l10 = new ListNode(7);
const result5 = addTwoNumbers(l9, l10);
const expected5 = new ListNode(2, new ListNode(1));
console.assert(JSON.stringify(result5) === JSON.stringify(expected5), "Single digit numbers test failed");
console.log("Single digit numbers test passed!");

// Large numbers with multiple carries
console.log("Testing large numbers with multiple carries...");
const l11 = new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9)))))));
const l12 = new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9))));
const result6 = addTwoNumbers(l11, l12);
const expected6 = new ListNode(8, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(0, new ListNode(0, new ListNode(0, new ListNode(1))))))));
console.log("Result:", JSON.stringify(result6));
console.assert(JSON.stringify(result6) === JSON.stringify(expected6), "Large numbers with multiple carries test failed");
console.log("Large numbers with multiple carries test passed!");

// One number much longer than the other
console.log("Testing one number much longer than the other...");
const l13 = new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9, new ListNode(9))))))))));
const l14 = new ListNode(1);
const result7 = addTwoNumbers(l13, l14);
const expected7 = new ListNode(0, new ListNode(0, new ListNode(0, new ListNode(0, new ListNode(0, new ListNode(0, new ListNode(0, new ListNode(0, new ListNode(0, new ListNode(0, new ListNode(1)))))))))));
console.log("Result:", JSON.stringify(result7));
console.assert(JSON.stringify(result7) === JSON.stringify(expected7), "One number much longer test failed");
console.log("One number much longer test passed!");

// Performance test with longer numbers
console.log("Testing performance with longer numbers...");
function createLongNumber(length, digit) {
  if (length === 0) return null;
  const head = new ListNode(digit);
  let current = head;
  for (let i = 1; i < length; i++) {
    current.next = new ListNode(digit);
    current = current.next;
  }
  return head;
}

const longNum1 = createLongNumber(50, 7);
const longNum2 = createLongNumber(50, 2);
const result8 = addTwoNumbers(longNum1, longNum2);
// Just verify it doesn't crash and returns a valid list
console.assert(result8 !== null, "Performance test failed");
console.log("Performance test passed!");