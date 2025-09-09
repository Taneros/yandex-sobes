
Task 1: Reverse Linked List
Visualization: 1 -> 2 -> 3 -> 4 -> null should become 4 -> 3 -> 2 -> 1 -> null.

Initial Guiding Questions
Core Concepts:
What is the fundamental operation needed to reverse a linked list? -- set pointer to prev
How do you traverse a linked list while modifying its structure? -- loop
What pointers need to be tracked during the reversal process? -- curr, next, prev
How do you handle the edge case of an empty list or single node? -- dunno

Implementation Strategy:
How many pointers do you need to keep track of during reversal? -- three
In what order should you update the pointers to avoid losing references? -- 
current is updated in the loop
next = curr
curr =prev
 prev = curr

 and do this for all iterations

How do you know when you've reached the end of the original list? -- curr == null
What should the function return after reversal is complete? -- prev ?

Advanced Considerations:
What are the differences between iterative and recursive approaches? -- dunno ?
How do the time and space complexities compare between approaches? -- pointers is just O(n)
How would you handle a doubly linked list instead of singly linked? -- dunno
What are the potential pitfalls in pointer manipulation? -- not correctly linked?

Theory & Concepts

Linked List Fundamentals:
Node Structure: Each node contains data and a reference to the next node
Head Pointer: Reference to the first node in the list
Traversal: Moving through the list by following next pointers
Pointer Reassignment: Changing what a node's next pointer points to



The Intuition: 

You need to change each node's next pointer to point to its previous node. 
But you can't go backwards! So you need to keep track of the previous node as you traverse.

Key Concepts:

Pointer Manipulation

Iterative traversal


Reversal Algorithm Patterns:
Iterative Approach: Three-pointer technique with O(1) space complexity
Recursive Approach: Function call stack provides implicit storage with O(n) space
Edge Case Handling: Empty lists, single nodes, and two-node lists
Reference Management: Ensuring no nodes are lost during pointer updates

Pointer Manipulation Principles:
Three-Pointer Technique: Previous, Current, and Next nodes
Reference Preservation: Storing next node before breaking links
Progressive Update: Moving pointers one step at a time
Termination Condition: Reaching the end of the original list

Key Questions to Consider:
What is the minimum number of pointers needed for safe reversal?
How do you prevent losing references to nodes during the process?
What's the difference in space complexity between iterative and recursive solutions?
How do you handle cycles or malformed lists?

Think about:
The simplest way to reverse connections between nodes
Whether you need to store multiple references or if there's an elegant approach
How the algorithm behaves with edge cases like empty or single-node lists
The relationship between list length and algorithm efficiency
What's your initial approach for tackling this linked list reversal problem?

Pseudocode Snippet:

text
FUNCTION reverseList(head):
    // Initialize two pointers: 'prev' to null, 'curr' to head.
    prev = null
    curr = head

    WHILE curr is not null:
        // Store the next node before we overwrite curr.next
        nextTemp = curr.next
        // This is the core reversal step: point current backwards
        curr.next = prev
        // Move the pointers one step forward for the next iteration
        prev = curr
        curr = nextTemp

    // At the end, 'prev' will be the new head of the reversed list.
    RETURN prev
Complexity: O(n) time (one pass), O(1) space (only using a few pointers). This is optimal.



