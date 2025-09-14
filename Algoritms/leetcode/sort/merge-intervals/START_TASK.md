# Merge Intervals - Initial Guiding Questions

## Core Concepts:
1. How can you efficiently identify overlapping intervals in an array?
2. What approach would you take to merge intervals that overlap or are adjacent?
3. How does sorting the intervals help in solving this problem?
4. What data structure would be most suitable for storing the merged result?

## Implementation Strategy:
1. How would you determine if two intervals overlap?
2. What's the most efficient way to process all intervals to find merges?
3. How do you handle edge cases like empty arrays or single intervals?
4. When should you add an interval to the result vs merge it with the last one?

## Theory & Concepts

### Interval Merging Fundamentals:
- **Overlap Detection**: Understanding when two intervals overlap or are adjacent
- **Sorting Strategy**: Using sorting to simplify the merging process
- **Greedy Approach**: Processing intervals in order and making locally optimal choices
- **Result Building**: Efficiently constructing the final merged array

### Key Questions to Consider:
1. What makes this problem suitable for a greedy approach?
2. How do you efficiently determine if intervals overlap?
3. What are the performance trade-offs between different approaches?
4. How do you handle edge cases like empty arrays or non-overlapping intervals?

## Think about:
- The relationship between interval start/end points and overlap conditions
- Whether you need to sort the intervals first and by what criteria
- How to efficiently build the result array without unnecessary operations
- The time and space complexity of your approach

What's your initial approach for tackling this merge intervals problem?