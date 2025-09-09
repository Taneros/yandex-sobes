Task 1: Linked List Cycle Detection
Initial Guiding Questions
Core Concepts:
What makes a linked list have a cycle?
How can you detect if you've visited a node before?
What data structures can help track visited nodes?
How do you handle edge cases like empty lists or single nodes?

Implementation Strategy:
How would you approach tracking which nodes you've already visited?
What's the most memory-efficient way to detect a cycle?
Should you consider the follow-up requirement for O(1) space complexity?
What are the time and space complexity implications of different approaches?

Theory & Concepts

The Intuition (The Classic Analogy): 
Imagine a racetrack. If two runners are on the track, and one is faster than the other, the faster runner will **eventually** lap the slower one if the track is circular. If the track is straight, the faster runner just reaches the end.

Key Concepts:

Two Pointers (Fast & Slow)

Cycle detection

Hash Table Application Patterns:
Node Tracking: Using Sets/Maps to track visited node references
Cycle Detection: Identifying when we revisit a node
Memory vs Time Trade-offs: Hash table approach vs Floyd's algorithm
Edge Case Handling: Empty lists, single nodes, self-cycles

Two Pointer Technique (Floyd's Cycle Detection):
Fast and Slow Pointers: Moving at different speeds to detect cycles
Mathematical Foundation: Why the two-pointer approach works
Space Optimization: O(1) space complexity approach
Implementation Details: Pointer movement patterns and termination conditions

Key Questions to Consider:
What constitutes a cycle in a linked list?
How do you efficiently detect revisiting a node?
What are the performance trade-offs between different approaches?
How do you handle the follow-up constraint of O(1) space?

Think about:
The simplest way to detect if you've visited a node before
Whether you need to store node values or node references
How the two-pointer technique mathematically guarantees cycle detection
The relationship between list structure and algorithm efficiency
What's your initial approach for tackling this cycle detection problem?

How it works:

Initialize two pointers at the head: slow and fast.

Move slow by one node (slow = slow.next).

Move fast by two nodes (fast = fast.next.next).

If there is a cycle, fast and slow will eventually meet (fast == slow).

If there is no cycle, fast will eventually hit null.

Pseudocode Snippet:

FUNCTION hasCycle(head):
    slow = head
    fast = head

    WHILE fast is not null AND fast.next is not null:
        slow = slow.next
        fast = fast.next.next
        IF slow == fast:
            RETURN true

    RETURN false