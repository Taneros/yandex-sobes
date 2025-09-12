Task 1: Add Two Numbers
Initial Guiding Questions
Core Concepts:
How do you represent numbers in reverse order in a linked list?
What are the key challenges when adding two numbers with different lengths?
How do you handle carry-over values during addition?
How can you manage memory efficiently while building the result list?

Implementation Strategy:
How would you approach adding digits from two linked lists?
What's the most efficient way to handle different list lengths?
How do you propagate carry values through the addition process?
How do you determine when to stop the addition process?

Advanced Considerations:
What are the edge cases you need to consider in this problem?
How do you handle the final carry if it exists after processing all digits?
What are the time and space complexity trade-offs in different approaches?
How would you optimize for memory usage versus code simplicity?

Theory & Concepts
Linked List Addition Fundamentals:
Digit-by-Digit Addition: Processing one digit at a time from least to most significant
Carry Propagation: Handling overflow from digit addition
List Length Management: Dealing with numbers of different lengths
Memory Efficiency: Building result list without unnecessary allocations

Carry Handling:
Carry Generation: When sum of digits exceeds 9
Carry Propagation: Moving carry to next digit position
Final Carry: Handling carry after all digits are processed
Carry Initialization: Starting with zero carry

Edge Case Management:
Empty Lists: Handling null inputs
Single Digit Numbers: Processing minimal inputs
Maximum Length Numbers: Handling large numbers
Carry Only Results: When result is one digit longer than inputs

Key Questions to Consider:
How do you handle addition when one number is longer than the other?
What happens when you have a carry after processing all digits?
How do you efficiently build the result linked list?
What are the performance implications of different implementation approaches?

Think about:
The relationship between this problem and elementary school addition
Whether you can process the lists simultaneously or need separate passes
How carry values flow through the addition process
The balance between memory usage and implementation complexity
What's your initial approach for tackling this addition problem?