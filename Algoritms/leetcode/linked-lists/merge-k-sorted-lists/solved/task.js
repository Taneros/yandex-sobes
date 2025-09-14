/**
 * 
You are given an array of k linked-lists lists, each linked-list is sorted in ascending order.

Merge all the linked-lists into one sorted linked-list and return it.

 

Example 1:

Input: lists = [[1,4,5],[1,3,4],[2,6]]
Output: [1,1,2,3,4,4,5,6]
Explanation: The linked-lists are:
[
  1->4->5,
  1->3->4,
  2->6
]
merging them into one sorted linked list:
1->1->2->3->4->4->5->6
Example 2:

Input: lists = []
Output: []
Example 3:

Input: lists = [[]]
Output: []
 

solution

lists = [[1,4,5],[1,3,4],[2,6]]

interval 1

    loop 0
    0        interv + 0
    [1,4,5] [1,3,4] => [1,1,3,4,4,5]

    lists[0] = [1,1,3,4,4,5]

    lists [[1,1,3,4,4,5],[1,3,4],[2,6]]

  interval *=2

////====================//////
interval 1

loop 1
i = 2  i < 3 - 2

skip


interval 2

loop 0
0             2 + 0
[1,1,3,4,4,5] [2,6] => [1,1,2,3,4,4,5, 6]

lists[0] = [1,1,2,3,4,4,5, 6]



 */

/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */

function mergeTwoList(list1, list2) {
  const dummy = ListNode(-Infinity)
  let tail = dummy

  while (list1 !== null && list2 !== null) {
    if (list1.val <= list2.val) {
      tail.next = list1
      list1 = list1.next
    } else {
      tail.next = list2
      list2 = list2.next
    }
    tail = tail.next
  }

  if (list1 == null) {
    tail.next = list2
  } else {
    tail.next = list1
  }

  return dummy.next
}

// first solution
var mergeKLists = function (lists) {

  if (lists.length === 0 || lists == null) {
    return null
  }

  let interval = 1

  while (interval < lists.length) {
    for (let i = 0; i < lists.length - interval; i += interval * 2) {
      const merged = mergeTwoList(lists[i], lists[i + interval])
      lists[i] = merged
    }
    interval *= 2
  }

  return lists[0]
};

// second solution

var mergeKLists2 = function (lists) {

  if (lists.length === 0 || lists == null) {
    return null
  }

  while (lists.length > 1) {
    const list1 = lists.shift()
    const list2 = lists.shift()

    const merged = mergeTwoList(list1, list2)

    lists.push(merged)
  }

  return lists[0]
};

function mergeKLists3 (lists) {
    if (lists.length === 0 || lists == null) {
    return null
  }

  if (lists.length === 1) {
    return lists[0]
  }

  const mid = Math.floor(lists.length / 2)
  const left = mergeKLists3(lists.slice(0, mid))
  const right = mergeKLists3(lists.slice(mid))

  return mergeTwoList(left, right)
}

// Test Cases:
// Normal Test Scenarios:
// Basic merge with three lists
console.log("Testing basic merge with three lists...");
const list1 = new ListNode(1, new ListNode(4, new ListNode(5)));
const list2 = new ListNode(1, new ListNode(3, new ListNode(4)));
const list3 = new ListNode(2, new ListNode(6));
const lists1 = [list1, list2, list3];
const result1 = mergeKLists(lists1);
const expected1 = new ListNode(1, new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(4, new ListNode(5, new ListNode(6))))))));
console.log("Result:", JSON.stringify(result1));
console.assert(JSON.stringify(result1) === JSON.stringify(expected1), "Basic merge test failed");
console.log("Basic merge test passed!");

// Many short lists
console.log("Testing many short lists...");
const list4 = new ListNode(1);
const list5 = new ListNode(2);
const list6 = new ListNode(3);
const list7 = new ListNode(4);
const list8 = new ListNode(5);
const lists2 = [list4, list5, list6, list7, list8];
const result2 = mergeKLists(lists2);
const expected2 = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5)))));
console.log("Result:", JSON.stringify(result2));
console.assert(JSON.stringify(result2) === JSON.stringify(expected2), "Many short lists test failed");
console.log("Many short lists test passed!");

// Lists with different lengths
console.log("Testing lists with different lengths...");
const list9 = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5, new ListNode(6, new ListNode(7, new ListNode(8, new ListNode(9, new ListNode(10))))))))));
const list10 = new ListNode(11, new ListNode(12));
const list11 = new ListNode(13);
const lists3 = [list9, list10, list11];
const result3 = mergeKLists(lists3);
const expected3 = new ListNode(1, new ListNode(2, new ListNode(3, new ListNode(4, new ListNode(5, new ListNode(6, new ListNode(7, new ListNode(8, new ListNode(9, new ListNode(10, new ListNode(11, new ListNode(12, new ListNode(13)))))))))))));
console.log("Result:", JSON.stringify(result3));
console.assert(JSON.stringify(result3) === JSON.stringify(expected3), "Different lengths test failed");
console.log("Different lengths test passed!");

// Lists with negative numbers
console.log("Testing lists with negative numbers...");
const list12 = new ListNode(-5, new ListNode(-3, new ListNode(-1)));
const list13 = new ListNode(-4, new ListNode(-2, new ListNode(0)));
const list14 = new ListNode(1, new ListNode(2, new ListNode(3)));
const lists4 = [list12, list13, list14];
const result4 = mergeKLists(lists4);
const expected4 = new ListNode(-5, new ListNode(-4, new ListNode(-3, new ListNode(-2, new ListNode(-1, new ListNode(0, new ListNode(1, new ListNode(2, new ListNode(3)))))))));
console.log("Result:", JSON.stringify(result4));
console.assert(JSON.stringify(result4) === JSON.stringify(expected4), "Negative numbers test failed");
console.log("Negative numbers test passed!");

// Critical Test Scenarios:
// Empty input
console.log("Testing empty input...");
console.assert(JSON.stringify(mergeKLists([])) === JSON.stringify(null), "Empty input test failed");
console.log("Empty input test passed!");

// Single empty list
console.log("Testing single empty list...");
console.assert(JSON.stringify(mergeKLists([null])) === JSON.stringify(null), "Single empty list test failed");
console.log("Single empty list test passed!");

// Multiple empty lists
console.log("Testing multiple empty lists...");
console.assert(JSON.stringify(mergeKLists([null, null])) === JSON.stringify(null), "Multiple empty lists test failed");
console.log("Multiple empty lists test passed!");

// Single list
console.log("Testing single list...");
const singleList = new ListNode(1, new ListNode(2, new ListNode(3)));
const result5 = mergeKLists([singleList]);
const expected5 = new ListNode(1, new ListNode(2, new ListNode(3)));
console.assert(JSON.stringify(result5) === JSON.stringify(expected5), "Single list test failed");
console.log("Single list test passed!");

// Performance test with many short lists
console.log("Testing performance with many short lists...");
function createManyShortLists(count) {
  const lists = [];
  for (let i = 0; i < count; i++) {
    lists.push(new ListNode(i * 2, new ListNode(i * 2 + 1)));
  }
  return lists;
}
const manyLists = createManyShortLists(100);
const result6 = mergeKLists(manyLists);
// Just verify it doesn't crash and returns a valid list
console.assert(result6 !== null, "Performance test failed");
console.log("Performance test passed!");
