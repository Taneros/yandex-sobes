/**
 * 
You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.

Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]
Example 2:

Input: list1 = [], list2 = []
Output: []
Example 3:

Input: list1 = [], list2 = [0]
Output: [0]

 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */

class ListNode {
  constructor(val, next) {
    this.val = (val === undefined ? 0 : val);
    this.next = (next === undefined ? null : next);
  }
}
var mergeTwoLists = function(list1, list2) {
    const dummy = new ListNode(-Infinity)
    let tail = dummy

    while(list1 !== null && list2 !== null) {
      if(list1.val <= list2.val) {
        tail.next = list1
        list1 = list1.next
      } else {
        tail.next = list2
        list2 = list2.next
      }
      tail = tail.next
    }

    if(list1 == null) {
      tail.next = list2
    } else {
      tail.next = list1
    }

    return dummy.next

};

// Test Cases:
// Normal Test Scenarios:
// Basic merge with distinct values
console.log("Testing basic merge with distinct values...");
const list1 = new ListNode(1, new ListNode(2, new ListNode(4)));
const list2 = new ListNode(1, new ListNode(3, new ListNode(4)));
const result1 = mergeTwoLists(list1, list2);
const expected1 = new ListNode(1, new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(4))))));
console.log("Result:", JSON.stringify(result1));
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic merge test failed");
console.log("Basic merge test passed!");

// Lists with different lengths
console.log("Testing lists with different lengths...");
const list3 = new ListNode(1, new ListNode(2, new ListNode(3)));
const list4 = new ListNode(4, new ListNode(5));
const result2 = mergeTwoLists(list3, list4);
const expected2 = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
console.log("Result:", JSON.stringify(result2));
console.assert(JSON.stringify(result2) === JSON.stringify(expected2), "Different lengths test failed");
console.log("Different lengths test passed!");

// One list completely smaller than the other
console.log("Testing one list completely smaller than the other...");
const list5 = new ListNode(1, new ListNode(2, new ListNode(3)));
const list6 = new ListNode(4, new ListNode(5, new ListNode(6)));
const result3 = mergeTwoLists(list5, list6);
const expected3 = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5, new ListNode(6))))));
console.log("Result:", JSON.stringify(result3));
console.assert(JSON.stringify(result3) === JSON.stringify(expected3), "Smaller list test failed");
console.log("Smaller list test passed!");

// Lists with negative numbers
console.log("Testing lists with negative numbers...");
const list7 = new ListNode(-3, new ListNode(-1, new ListNode(2)));
const list8 = new ListNode(-2, new ListNode(0, new ListNode(4)));
const result4 = mergeTwoLists(list7, list8);
const expected4 = new ListNode(-3, new ListNode(-2, new ListNode(-1, new ListNode(0, new ListNode(2, new ListNode(4))))));
console.log("Result:", JSON.stringify(result4));
console.assert(JSON.stringify(result4) === JSON.stringify(expected4), "Negative numbers test failed");
console.log("Negative numbers test passed!");

// Critical Test Scenarios:
// Empty lists
console.log("Testing empty lists...");
console.assert(JSON.stringify(mergeTwoLists(null, null)) === JSON.stringify(null), "Both empty lists test failed");
console.log("Both empty lists test passed!");

const emptyList = null;
const listWithZero = new ListNode(0);
console.assert(JSON.stringify(mergeTwoLists(emptyList, listWithZero)) === JSON.stringify(new ListNode(0)), "Empty and non-empty list test failed");
console.log("Empty and non-empty list test passed!");

// Single nodes
console.log("Testing single nodes...");
const node1 = new ListNode(1);
const node2 = new ListNode(2);
const result5 = mergeTwoLists(node1, node2);
const expected12 = new ListNode(1, new ListNode(2));
console.assert(JSON.stringify(result5) === JSON.stringify(expected12), "Single nodes test failed");
console.log("Single nodes test passed!");

// Equal values
console.log("Testing equal values...");
const list111 = new ListNode(1, new ListNode(1, new ListNode(1)));
const list11 = new ListNode(1, new ListNode(1));
const result6 = mergeTwoLists(list111, list11);
const expectedEqual = new ListNode(1, new ListNode(1, new ListNode(1, new ListNode(1, new ListNode(1)))));
console.assert(JSON.stringify(result6) === JSON.stringify(expectedEqual), "Equal values test failed");
console.log("Equal values test passed!");

// Different lengths (continued)
console.log("Testing different lengths...");
const longList = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
const shortList = new ListNode(2, new ListNode(4));
const result7 = mergeTwoLists(longList, shortList);
const expectedDiffLengths = new ListNode(1, new ListNode(2, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(4, new ListNode(5)))))));
console.assert(JSON.stringify(result7) === JSON.stringify(expectedDiffLengths), "Different lengths continuation test failed");
console.log("Different lengths continuation test passed!");
