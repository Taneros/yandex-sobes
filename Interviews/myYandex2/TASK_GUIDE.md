# MyYandex2 Interview Tasks - Complete Guide

## Overview
This guide documents the complete learning journey through the myYandex2 interview task series, covering variable scoping, retry logic, promise aggregation, and selective array sorting algorithms.

## Task 1: Variable Scoping and Loop Interaction Analysis

### Problem Statement
Analyze what will be logged to the console by this code:

```javascript
(function() {
    function foo() {
        for(i = 0; i < 3; i++) {
            console.log(i);
        }
    }

    for(i = 0; i < 3; i++) {
        foo();
    }
})()
```

### Guiding Questions
1. What scope does the variable `i` have when declared without `var`, `let`, or `const`?
2. Are there one or two different `i` variables in this code?
3. How do the loops affect each other's execution?
4. What will be the sequence of console outputs?

### Theory & Concepts
- **Variable scoping**: Function scope vs global scope with implicit declarations
- **Variable hoisting**: How undeclared variables are created
- **IIFE (Immediately Invoked Function Expression)**: Scope isolation
- **Loop variable sharing**: Common JavaScript pitfall

### Solution Evolution

**User's Initial Analysis:** Expected "012 012 012" (three complete iterations)

**User's Corrected Understanding:** Recognized "012" (only one iteration) with insight about shared variable scope.

**Correct Analysis:**
1. **First execution:** Outer loop starts with `i = 0`, calls `foo()`
2. **Inside foo():** Loop runs `i = 0, 1, 2` → logs **0, 1, 2**
3. **Back to outer loop:** `i` is now **3** (after inner loop finished)
4. **Outer loop condition:** `i < 3` is now `3 < 3` = **false**
5. **Result:** Outer loop exits immediately, `foo()` only called once

**Answer:** `0 1 2` (logged only once)

### Key Learning Insights

**Critical JavaScript Concept:** Variables declared without `var`, `let`, or `const` are created in the nearest function scope (or global if not in a function).

**Variable Resolution Process:**
1. When `i = 0` is executed, JavaScript looks for existing variable `i` in current scope
2. If not found, looks in parent scope (IIFE)
3. If not found there, looks in global scope
4. **Only then** creates new variable in current scope
5. In this case: outer loop creates `i` in IIFE scope first, inner loop **reuses** the same variable

**The Tricky Part:** JavaScript prioritizes **finding existing variables** over creating new ones when using assignment without declaration keywords.

### Alternative Scenarios

**If using proper variable declarations:**

```javascript
(function() {
    function foo() {
        for(var i = 0; i < 3; i++) { // Local variable
            console.log(i);
        }
    }

    for(var i = 0; i < 3; i++) { // Separate local variable
        foo();
    }
})()
```
**Output:** `0 1 2 0 1 2 0 1 2` (three complete iterations)

### Interview Discussion Points
- Variable declaration best practices (`var`, `let`, `const`)
- Scope chain and variable resolution
- Common JavaScript gotchas and debugging techniques
- IIFE patterns and use cases

---

## Task 2: URL Fetch with Retry Logic

### Problem Statement
Implement a function that takes a URL and number of retry attempts, fetches data from the URL, retries on failure up to the specified number of times, and logs an error if all attempts fail.

**Function Signature:**
```javascript
function get(url, count) {
    // Implementation
}
```

### Guiding Questions
1. How will you structure the retry loop?
2. What constitutes a "failure" that should trigger a retry?
3. How do you track the number of attempts made?
4. What should the function return on success vs failure?
5. When and what should be logged to the console?

### Theory & Concepts
- **Async retry patterns**: Implementing resilient network operations
- **Error handling**: Distinguishing between network and HTTP errors
- **Promise coordination**: Managing async flow control
- **Counter management**: Tracking attempt limits correctly

### Solution Evolution

**User's Initial Attempts:**
1. **Infinite loop issue**: Used `while(counter < count) { tryFetch() }` causing synchronous infinite loops
2. **Double rejection**: Had multiple places calling `rej()`, risking promise rejection errors
3. **Counter logic confusion**: Mixed up increment timing and condition checking

**User's Learning Process:**
- Started with basic promise structure ✓
- Identified need for counter tracking ✓
- Struggled with asynchronous retry timing ✗
- Learned to replace `while` loops with conditional `if` statements ✓
- Fixed counter increment order and conditions ✓

**Final Corrected Solution:**
```javascript
function get(url, count) {
  return new Promise(function (res, rej) {
    var counter = 0;

    function tryFetch() {
      fetch(url).then(async function (resp) {
        if (resp.ok) {
          var data = await resp.json()
          return res(data)
        } else {
          throw new Error('HTTP Error: ' + resp.status);
        }
      }).catch(function (err) {
        counter++
        if (counter < count) {
          tryFetch()
        } else {
          console.error('Resource not available')
          rej(new Error('Failed after ' + count + ' attempts'))
        }
      })
    }

    tryFetch()
  })
}
```

### Key Fixes Applied

1. **Eliminated infinite loops**: Replaced `while` with conditional `if` for async retry
2. **Unified error handling**: Both network errors and HTTP errors handled consistently
3. **Single rejection point**: Ensured promise only rejected once
4. **Proper counter logic**: Increment first, then check if more attempts remain
5. **Meaningful error messages**: Added context about failure reasons

### Alternative Implementations

**ES6 Solutions:**

1. **Async/await approach:**
```javascript
async function get(url, count) {
  let counter = 0;
  
  while (counter < count) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return await response.json();
      } else {
        throw new Error(`HTTP Error: ${response.status}`);
      }
    } catch (error) {
      counter++;
      if (counter >= count) {
        console.error('Resource not available');
        throw new Error(`Failed after ${count} attempts`);
      }
    }
  }
}
```

2. **Recursive approach:**
```javascript
function get(url, count, attempt = 1) {
  return fetch(url)
    .then(async response => {
      if (response.ok) return await response.json();
      throw new Error(`HTTP Error: ${response.status}`);
    })
    .catch(error => {
      if (attempt >= count) {
        console.error('Resource not available');
        throw new Error(`Failed after ${count} attempts`);
      }
      return get(url, count, attempt + 1);
    });
}
```

**Pre-ES6 Solutions:**

1. **Most concise version:**
```javascript
function get(url, count) {
  return new Promise(function(resolve, reject) {
    var counter = 0;
    function tryFetch() {
      fetch(url).then(function(resp) {
        return resp.ok ? resp.json() : Promise.reject(new Error('HTTP Error'));
      }).then(resolve).catch(function(err) {
        if (++counter >= count) {
          console.error('Resource not available');
          reject(new Error('Failed after ' + count + ' attempts'));
        } else {
          tryFetch();
        }
      });
    }
    tryFetch();
  });
}
```

### Common Pitfalls Addressed

1. **Synchronous retry loops**: Never use `while` loops for async operations
2. **Counter increment timing**: Increment before condition check, not after
3. **Multiple promise resolutions**: Ensure single resolution/rejection per promise
4. **Error type handling**: Handle both network and HTTP errors uniformly

### Complexity Analysis
- **Time Complexity:** O(n) where n is the number of retries (worst case)
- **Space Complexity:** O(1) - constant space for tracking attempts

### Real-world Considerations
- **Exponential backoff**: Adding delays between retry attempts
- **Circuit breaker patterns**: Preventing cascading failures
- **Different retry strategies**: Based on error types
- **Timeout handling**: Maximum wait time per request

---

## Task 3: Promise Results Aggregation

### Problem Statement
Implement a function that takes an array of promises and returns all results in a structured format showing success/failure status, similar to `Promise.allSettled()`.

**Expected Output Format:**
```javascript
[
  {"status": "resolved", "value": 42}, 
  {"status": "rejected", "reason": "nope"}
]
```

**Test Data:**
```javascript
const promises = [
  delay(50).then(() => 42),
  delay(75).then(() => { throw 'nope'; })
];
```

### Guiding Questions
1. How do you handle multiple promises that might resolve or reject independently?
2. What's the difference between waiting for ALL promises vs waiting for ALL promises to settle?
3. How do you capture both successful values and error reasons?
4. Should the function fail if ANY promise rejects, or should it collect ALL results regardless?

### Theory & Concepts
- **Promise.allSettled() behavior**: Waiting for all promises to complete regardless of outcome
- **Promise aggregation patterns**: Collecting mixed success/failure results
- **Closure variables in loops**: The classic async loop variable problem
- **Result ordering**: Maintaining input array order in output

### Solution Evolution

**User's Initial Attempts:**
1. **Basic structure**: Understood need for Promise wrapper and counter tracking ✓
2. **Loop initialization bug**: `for (var i; i < array.length; i++)` - missing initialization ✗
3. **Status/property confusion**: Mixed up 'resolved'/'rejected' and 'value'/'reason' ✗
4. **Closure variable issue**: Classic loop + async callback problem with variable `i` ✗

**User's Learning Process:**
- Grasped the overall pattern quickly ✓
- Struggled with JavaScript loop closure fundamentals ✗
- Fixed status and property naming after guidance ✓
- Required help with IIFE closure solution ✓

**Final Corrected Solution:**
```javascript
function getResult(promiseArr) {
  if(promiseArr.length === 0) {
    return Promise.resolve([])
  }

  return new Promise(function (res, rej) {
    var promisesArr = new Array(promiseArr.length)
    var completeCounter = 0

    for (var i = 0; i < promiseArr.length; i++) {
      (function(index) {
        promiseArr[index].then(function (value) {
          promisesArr[index] = { status: 'resolved', value: value }
        }).catch(function (err) {
          promisesArr[index] = { status: 'rejected', reason: err }
        }).finally(function () {
          completeCounter++
          if (completeCounter === promiseArr.length) { 
            res(promisesArr) 
          }
        })
      })(i)
    }
  })
}
```

### Key Fix: IIFE Closure Solution

**The Problem:** Variables in JavaScript loops + async callbacks
```javascript
// BROKEN - all callbacks reference final value of i
for (var i = 0; i < arr.length; i++) {
    promise.then(() => results[i] = value) // i is always arr.length!
}
```

**The Solution:** IIFE (Immediately Invoked Function Expression)
```javascript
// FIXED - each iteration captures its own index value
for (var i = 0; i < arr.length; i++) {
    (function(index) {
        promise.then(() => results[index] = value) // index is preserved!
    })(i)
}
```

### Alternative Implementations

**ES6 Solutions:**

1. **Using `let` instead of IIFE:**
```javascript
function getResult(promiseArr) {
  if (promiseArr.length === 0) return Promise.resolve([]);
  
  return new Promise((resolve) => {
    const results = new Array(promiseArr.length);
    let completed = 0;
    
    for (let i = 0; i < promiseArr.length; i++) { // let creates block scope
      promiseArr[i]
        .then(value => ({ status: 'resolved', value }))
        .catch(reason => ({ status: 'rejected', reason }))
        .then(result => {
          results[i] = result; // i is properly scoped
          if (++completed === promiseArr.length) resolve(results);
        });
    }
  });
}
```

2. **Using `forEach` (built-in index parameter):**
```javascript
function getResult(promiseArr) {
  if (promiseArr.length === 0) return Promise.resolve([]);
  
  return new Promise((resolve) => {
    const results = new Array(promiseArr.length);
    let completed = 0;
    
    promiseArr.forEach((promise, index) => { // index automatically scoped
      promise
        .then(value => ({ status: 'resolved', value }))
        .catch(reason => ({ status: 'rejected', reason }))
        .then(result => {
          results[index] = result;
          if (++completed === promiseArr.length) resolve(results);
        });
    });
  });
}
```

3. **Using native Promise.allSettled():**
```javascript
function getResult(promiseArr) {
  return Promise.allSettled(promiseArr).then(results =>
    results.map(result => ({
      status: result.status === 'fulfilled' ? 'resolved' : 'rejected',
      ...(result.status === 'fulfilled' 
          ? { value: result.value } 
          : { reason: result.reason })
    }))
  );
}
```

**Pre-ES6 Solutions:**

1. **Using `bind()` for index capture:**
```javascript
function getResult(promiseArr) {
  if (promiseArr.length === 0) return Promise.resolve([]);
  
  return new Promise(function(resolve) {
    var results = new Array(promiseArr.length);
    var completed = 0;
    
    function handleResult(index, result) {
      results[index] = result;
      completed++;
      if (completed === promiseArr.length) resolve(results);
    }
    
    for (var i = 0; i < promiseArr.length; i++) {
      promiseArr[i]
        .then(function(value) { 
          return { status: 'resolved', value: value };
        })
        .catch(function(reason) { 
          return { status: 'rejected', reason: reason };
        })
        .then(handleResult.bind(null, i)); // bind captures current i
    }
  });
}
```

### Complexity Analysis
- **Time Complexity:** O(n) where n is the number of promises (all run in parallel)
- **Space Complexity:** O(n) for the results array and tracking variables

### Interview Discussion Points
- **Closure fundamentals**: The classic "loop + async callback" problem
- **Promise.allSettled() similarity**: How the implementation mirrors native behavior
- **Memory efficiency**: Pre-allocating arrays vs dynamic growth
- **Error handling philosophy**: Treating rejections as data rather than errors

---

## Task 4: Selective Odd Number Sorting

### Problem Statement
Sort only the odd numbers in an array in ascending order while keeping even numbers in their original positions.

**Example:**
```javascript
[2, 3, 7, 4, 6, 1, 5, 8, 9] → [2, 1, 3, 4, 6, 5, 7, 8, 9]
```

### Guiding Questions
1. How do you determine if a number is odd vs even?
2. How can you sort only a subset of elements while preserving positions of others?
3. What's the most efficient approach - in-place modification or creating a new array?
4. Should you extract odd numbers first, sort them, then place them back?

### Theory & Concepts
- **Selective sorting algorithms**: Sorting subsets while preserving structure
- **Array manipulation patterns**: Extract, transform, redistribute
- **Modulo operator**: Efficient odd/even detection
- **Immutable vs mutable operations**: Array copying considerations

### Solution Evolution

**User's Initial Attempt:**
```javascript
const oddIndexArr = []
const oddsArr = arr.map((num, index) => {
  if (num % 2 === 0) {      // Logic reversed!
    oddIndexArr.push(index)  // Tracking even positions
    return num
  }
  return false
}).filter(Boolean).sort()   // Keeping evens, filtering odds
```

**Issues Identified:**
1. **Logic reversal**: Checking for even numbers instead of odd
2. **Index tracking confusion**: Storing even positions instead of odd positions
3. **Filter logic error**: Keeping evens and removing odds

**User's Final Solution:**
```javascript
function oddSort(arr) {
  const oddIndexArr = []
  const copyArr = [...arr]

  const oddsArr = copyArr.map((num, index) => {
    if (num % 2 !== 0) {      // Fixed: checking for odd numbers
      oddIndexArr.push(index)  // Fixed: tracking odd positions
      return num
    }
    return false
  }).filter(Boolean).sort((a,b) => a - b)  // Fixed: extracting odds

  oddsArr.forEach((num, index) => {
    copyArr[oddIndexArr[index]] = num
  });

  return copyArr
}
```

### Algorithm Analysis

**Approach:** Two-pass extraction and redistribution
1. **Pass 1**: Extract odd numbers and track their positions
2. **Sort**: Sort the extracted odd numbers
3. **Pass 2**: Place sorted odds back at their original positions

**Example Trace:**
- Input: `[2, 3, 7, 4, 6, 1, 5, 8, 9]`
- Odd positions: `[1, 2, 5, 6, 8]` (indices where 3,7,1,5,9 are)
- Extracted odds: `[3, 7, 1, 5, 9]`
- Sorted odds: `[1, 3, 5, 7, 9]`
- Final result: `[2, 1, 3, 4, 6, 5, 7, 8, 9]` ✅

### Alternative Implementations

**ES6 Solutions:**

1. **Using filter + forEach (more readable):**
```javascript
function oddSort(arr) {
  const result = [...arr];
  const odds = arr.filter(x => x % 2 !== 0).sort((a, b) => a - b);
  
  let oddIndex = 0;
  for (let i = 0; i < result.length; i++) {
    if (result[i] % 2 !== 0) {
      result[i] = odds[oddIndex++];
    }
  }
  
  return result;
}
```

2. **Functional approach with reduce:**
```javascript
function oddSort(arr) {
  const odds = arr.filter(x => x % 2 !== 0).sort((a, b) => a - b);
  let oddIndex = 0;
  
  return arr.map(num => num % 2 !== 0 ? odds[oddIndex++] : num);
}
```

3. **In-place with two pointers:**
```javascript
function oddSort(arr) {
  const result = [...arr];
  const oddIndices = [];
  
  // Collect odd positions
  for (let i = 0; i < result.length; i++) {
    if (result[i] % 2 !== 0) oddIndices.push(i);
  }
  
  // Sort odds by value at those positions
  oddIndices.sort((a, b) => result[a] - result[b]);
  
  // Extract sorted values
  const sortedOdds = oddIndices.map(i => result[i]);
  
  // Place back
  oddIndices.forEach((pos, i) => result[pos] = sortedOdds[i]);
  
  return result;
}
```

**Pre-ES6 Solutions:**

1. **Classic approach:**
```javascript
function oddSort(arr) {
  var result = arr.slice(); // Copy array
  var odds = [];
  var oddPositions = [];
  
  // Extract odds and positions
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      odds.push(arr[i]);
      oddPositions.push(i);
    }
  }
  
  // Sort odds
  odds.sort(function(a, b) { return a - b; });
  
  // Place back
  for (var j = 0; j < odds.length; j++) {
    result[oddPositions[j]] = odds[j];
  }
  
  return result;
}
```

2. **Memory-optimized version:**
```javascript
function oddSort(arr) {
  var result = arr.slice();
  var oddIndices = [];
  
  for (var i = 0; i < result.length; i++) {
    if (result[i] % 2 !== 0) oddIndices.push(i);
  }
  
  oddIndices.sort(function(a, b) { return result[a] - result[b]; });
  
  var sortedValues = oddIndices.map(function(i) { return result[i]; });
  
  for (var j = 0; j < oddIndices.length; j++) {
    result[oddIndices[j]] = sortedValues[j];
  }
  
  return result;
}
```

### Complexity Analysis

**User's Solution:**
- **Time Complexity:** O(n + k log k) where n = array length, k = number of odd numbers
  - O(n) for extraction and placement
  - O(k log k) for sorting odds
  - In worst case (all odd): O(n log n)
- **Space Complexity:** O(n) due to array copying

**Space Optimization Options:**
- **In-place modification**: O(k) space (only for odd tracking)
- **No array copy**: Modify original array directly

### Edge Cases Handled
- **Empty array**: Returns empty array
- **All even numbers**: Returns identical array  
- **All odd numbers**: Returns fully sorted array
- **Single element**: Returns unchanged

### Interview Discussion Points
- **Algorithm trade-offs**: Time vs space complexity
- **Immutable vs mutable approaches**: When to preserve original data
- **Sorting stability**: Does order matter for equal elements?
- **Alternative approaches**: In-place vs out-of-place solutions
- **Real-world applications**: UI element reordering, data visualization

---

## Complete Task Series Summary

### Skills Demonstrated
1. **JavaScript Fundamentals**: Variable scoping, closure understanding, loop interactions
2. **Async Programming**: Promise handling, retry logic, error coordination
3. **Algorithm Design**: Selective sorting, array manipulation, optimization strategies
4. **Problem Solving**: Debugging complex issues, iterative improvement, pattern recognition

### Key JavaScript Concepts Covered
- **Scope and Closures**: Variable resolution, IIFE patterns, closure capture
- **Promise Patterns**: Aggregation, retry logic, error handling strategies
- **Array Algorithms**: Filtering, sorting, selective operations
- **Async Control Flow**: Managing multiple concurrent operations

### Learning Progression Highlights
- **Variable Scoping Mastery**: From confusion about shared variables to deep understanding
- **Retry Logic Evolution**: From infinite loops to robust async retry patterns
- **Closure Problem Solving**: From closure confusion to IIFE mastery
- **Algorithm Optimization**: From initial attempts to efficient, clean solutions

### Common JavaScript Pitfalls Addressed
1. **Implicit variable declarations**: Understanding scope creation rules
2. **Async loop variables**: The classic closure capture problem
3. **Promise coordination**: Avoiding multiple resolutions and race conditions
4. **Array method chaining**: Proper use of map, filter, and reduce patterns

### Interview Readiness
This task series demonstrates comprehensive understanding of:
- Core JavaScript language features and gotchas
- Async programming patterns and error handling
- Algorithm design and complexity analysis
- Code debugging and iterative improvement
- Modern vs legacy JavaScript patterns

### Advanced Topics for Further Study
1. **Exponential backoff** in retry logic
2. **WeakMap-based caching** for memory efficiency
3. **Generator functions** for lazy evaluation
4. **Worker threads** for CPU-intensive sorting
5. **Functional programming** patterns and immutability

---

## Conclusion

The myYandex2 task series provides excellent coverage of intermediate to advanced JavaScript topics, from fundamental scoping issues to complex async patterns. The progressive difficulty and detailed solution evolution make this an invaluable resource for understanding common JavaScript challenges and developing robust problem-solving skills.

Each task builds upon previous concepts while introducing new challenges, creating a comprehensive learning experience that prepares candidates for real-world JavaScript development and technical interviews.