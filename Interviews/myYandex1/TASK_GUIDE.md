# MyYandex1 Interview Tasks - Complete Guide

## Overview
This guide documents the complete learning journey through the myYandex1 interview task series, covering array transformation, function context binding, promise analysis, and memoization patterns.

## Task 1: Array to Object Transformation

### Problem Statement
Transform an array of objects with `name` and `value` properties into a single object where names become keys and values become the corresponding values.

**Input:**
```javascript
var arr = [
    { name: 'width', value: 10 },
    { name: 'height', value: 20 },
    // ...
];
```

**Expected Output:**
```javascript
{
  width: 10,
  height: 20,
  ...
}
```

### Guiding Questions
1. What array method is best for accumulating values into a single result?
2. How do you destructure object properties in ES6?
3. What's the difference between `obj.property` and `obj[property]` access?
4. How do you handle dynamic property names in object creation?

### Theory & Concepts
- **Array.reduce()**: Fundamental accumulation pattern
- **Object destructuring**: ES6 syntax for extracting properties
- **Dynamic property access**: Using bracket notation for computed keys
- **Functional programming**: Immutable data transformation patterns

### Solution Evolution

**User's Final Solution:**
```javascript
const objFromArr = arr.reduce((acc, val) => {
  const {name, value} = val
  acc[name] = value
  return acc
}, {})
```

**Key Learning Points:**
- Proper use of `reduce()` for object accumulation
- Effective destructuring syntax
- Dynamic property assignment with bracket notation

### Alternative Implementations

**ES6 Solutions:**

1. **Destructuring in parameter (most concise):**
```javascript
const objFromArr = arr.reduce((acc, {name, value}) => {
  acc[name] = value;
  return acc;
}, {});
```

2. **One-liner with object spread:**
```javascript
const objFromArr = arr.reduce((acc, {name, value}) => ({...acc, [name]: value}), {});
```

3. **Using Object.fromEntries():**
```javascript
const objFromArr = Object.fromEntries(arr.map(({name, value}) => [name, value]));
```

**Pre-ES6 Solutions:**

1. **Classic approach:**
```javascript
var objFromArr = arr.reduce(function(acc, item) {
  acc[item.name] = item.value;
  return acc;
}, {});
```

2. **For loop approach:**
```javascript
var objFromArr = {};
for (var i = 0; i < arr.length; i++) {
  objFromArr[arr[i].name] = arr[i].value;
}
```

### Complexity Analysis
- **Time Complexity:** O(n) - single pass through array
- **Space Complexity:** O(n) - output object size proportional to input

### Interview Discussion Points
- When to use `reduce()` vs `forEach()` vs `map()`
- Object creation patterns and performance considerations
- Immutable vs mutable approaches
- ES6 features and browser compatibility

---

## Task 2: Function Context Binding

### Problem Statement
Make function `f` output 'yandex' without modifying the function body.

**Given:**
```javascript
function f(a, b) { console.log(this.x); }
var obj = {x: 'yandex'};
```

**Challenge:** Call `f` to output 'yandex'

### Guiding Questions
1. What is `this` trying to access inside function `f`?
2. How can you make `this` inside function `f` refer to the `obj` object?
3. What are the different methods in JavaScript for calling a function with a specific `this` context?
4. Do any of these methods also allow you to pass arguments to the function?

### Theory & Concepts
- **Function context (`this`)**: How `this` binding works in JavaScript
- **Explicit binding**: Using `call()`, `apply()`, and `bind()`
- **Method borrowing**: Calling functions with different contexts
- **Execution context**: Understanding how `this` is determined

### Solution Evolution

**User's Solution:**
```javascript
f.call(obj);
```

**Analysis:** Perfect identification of the most direct approach using `call()`.

### Alternative Implementations

**All viable solutions:**

1. **Using `call()` (user's approach - most common):**
```javascript
f.call(obj);
```

2. **Using `apply()`:**
```javascript
f.apply(obj);
```

3. **Using `bind()`:**
```javascript
const boundF = f.bind(obj);
boundF();
// Or one-liner: f.bind(obj)();
```

4. **Method assignment:**
```javascript
obj.f = f;
obj.f();
delete obj.f; // cleanup
```

### Method Comparison

| Method | Arguments Handling | Returns | Use Case |
|--------|-------------------|---------|----------|
| `call()` | Individual parameters: `f.call(obj, a, b)` | Result of function execution | When you know arguments upfront |
| `apply()` | Array of parameters: `f.apply(obj, [a, b])` | Result of function execution | When arguments are in array |
| `bind()` | Individual parameters: `f.bind(obj, a, b)` | New bound function | When you need reusable bound function |

### Interview Discussion Points
- Context binding is fundamental to JavaScript's prototype-based inheritance
- `call()` and `apply()` execute immediately, `bind()` returns new function
- All three methods are essential for functional programming patterns
- Understanding `this` binding is crucial for framework development

---

## Task 3: Promise Chain Analysis and Implementation

### Problem Statement
Multi-part challenge involving promise chain analysis, delay function creation, and conceptual questions.

### Part A: Promise Chain Analysis

**Code to analyze:**
```javascript
Promise.resolve(1)
    .then(function (x) { return x + 1; })
    .then(function (x) { throw new Error('My Error'); })
    .catch(function () { return 1; })
    .then(function (x) { return x + 1; })
    .then(function (x) { console.log(x); })
    .catch(console.error)
```

**Question:** What will be logged?

### Guiding Questions
1. What value does the first `.then()` receive and return?
2. When the second `.then()` throws an error, which handler catches it?
3. What does the `catch()` handler return, and how does this affect the chain?
4. What value will ultimately be logged to the console?

### Solution Evolution

**User's Analysis:** Correctly identified the output as **2**.

**Execution Flow:**
- `Promise.resolve(1)` → value: 1
- `.then(x => x + 1)` → value: 2 
- `.then(x => throw new Error())` → throws error, jumps to catch
- `.catch(() => return 1)` → recovers with value: 1
- `.then(x => x + 1)` → value: 2
- `.then(x => console.log(x))` → logs: **2**

**Key Insight:** When a `catch()` handler returns a value (not throws), it recovers the promise chain and continues with normal flow.

### Part B: Promise Implementation Tasks

**Task 1:** Create a delay function that returns a promise resolving after specified time.

**User's Solution:**
```javascript
function returnPromiseWithTimer() {
  return new Promise((res, rej) => {
    setTimeout(() => res('done'), 1000)
  })
}
```

**Learning Points:**
- Proper Promise constructor usage
- Correct setTimeout callback syntax (arrow function prevents immediate execution)
- Understanding asynchronous timing patterns

### Alternative Implementations

**ES6 Solutions:**

1. **Parameterized delay function:**
```javascript
const delay = (ms, value = 'done') => 
  new Promise(resolve => setTimeout(() => resolve(value), ms));
```

2. **With rejection option:**
```javascript
const delay = (ms, shouldReject = false) => 
  new Promise((resolve, reject) => 
    setTimeout(() => shouldReject ? reject('timeout') : resolve('done'), ms)
  );
```

**Pre-ES6 Solutions:**

1. **Classic function:**
```javascript
function delay(ms) {
  return new Promise(function(resolve) {
    setTimeout(function() { resolve('done'); }, ms);
  });
}
```

### Part C: Conceptual Questions

**Promise Constructor Execution Analysis:**
```javascript
new Promise(resolve => {
    console.log('0')
    resolve(1)
    console.log('1')
    resolve(2)
    console.log('2')
})
    .then(console.log);
```

**User's Analysis:** Correctly identified "0 1 2 1" as the output.

**Key Learning:** Promise constructor code executes synchronously; once resolved, subsequent `resolve()` calls are ignored; `.then()` handlers execute asynchronously.

### Interview Discussion Points
- Promise states and transitions
- Synchronous vs asynchronous execution timing
- Error handling and recovery patterns in promise chains
- Event loop and microtask queue behavior

---

## Task 4: Promise Memoization Function

### Problem Statement
Implement a memoization function for promise-returning functions with time-based cache expiration.

**Expected Usage:**
```javascript
let memoized = memoize(getData, 1000);
memoized().then(data1 => console.log(data1)) // получаем долго
.then(memoized).then(data2 => console.log(data2)) // получаем быстро, из кеша
.then(memoized).then(data3 => console.log(data3)); // получаем быстро, из кеша
```

### Guiding Questions
1. What data structure will you use to store cached results?
2. How will you track cache expiration time?
3. How do you handle the case where a function is called while a previous call is still pending?
4. Should cached values be promises or resolved values?

### Theory & Concepts
- **Memoization patterns**: Caching expensive operations
- **Time-based cache expiration**: TTL (Time To Live) strategies
- **Promise handling**: Managing async cached results
- **Closure-based state management**: Using lexical scope for private variables

### Solution Evolution

**User's Initial Attempts:**
- Started with basic structure but had setTimeout timing issues
- Initially called `res('done')` immediately instead of using callback
- Progressed through multiple iterations to understand async patterns

**Final Corrected Solution:**
```javascript
function memoFn(fn, cacheDuration) {
  var result;
  var expired = true;

  return function () {
    if (!expired) {
      return Promise.resolve(result);
    } else {
      expired = false; // Cache is now fresh
      
      // Set timer to expire cache after duration
      setTimeout(() => {
        expired = true;
      }, cacheDuration);

      return fn().then((resp) => {
        result = resp; // Store the resolved value
        return resp;   // Return the value
      });
    }
  };
}
```

### Alternative Implementations

**ES6 Solutions:**

1. **Timestamp-based approach:**
```javascript
function memoize(fn, cacheDuration) {
  let cache = null;
  let timestamp = 0;

  return function() {
    const now = Date.now();
    if (cache && (now - timestamp < cacheDuration)) {
      return Promise.resolve(cache);
    }
    
    timestamp = now;
    return fn().then(result => (cache = result, result));
  };
}
```

2. **Map-based with multiple function support:**
```javascript
function memoize(fn, cacheDuration) {
  const cache = new Map();
  
  return function(...args) {
    const key = JSON.stringify(args);
    const cached = cache.get(key);
    
    if (cached && Date.now() - cached.timestamp < cacheDuration) {
      return Promise.resolve(cached.value);
    }
    
    return fn(...args).then(result => {
      cache.set(key, { value: result, timestamp: Date.now() });
      return result;
    });
  };
}
```

**Pre-ES6 Solutions:**

1. **Most concise version:**
```javascript
function memoize(fn, cacheDuration) {
  var result, expired = true;
  return function() {
    if (!expired) return Promise.resolve(result);
    expired = false;
    setTimeout(function() { expired = true; }, cacheDuration);
    return fn().then(function(resp) { return result = resp; });
  };
}
```

### Key Learning Points

**Common Pitfalls Addressed:**
- **setTimeout immediate execution**: Using `setTimeout(fn(), delay)` vs `setTimeout(fn, delay)`
- **Promise resolution timing**: Understanding when to resolve cached vs fresh results
- **State management**: Properly tracking cache validity with boolean flags vs timestamps

### Complexity Analysis
- **Time Complexity:** O(1) for cache hits, O(n) for cache misses (where n is original function complexity)
- **Space Complexity:** O(1) for simple memoization, O(k) for multi-argument support

### Advanced Considerations
- **Race conditions**: What if function called multiple times before first resolves?
- **Memory leaks**: How to clean up expired caches?
- **Error handling**: Should errors be cached?
- **Argument support**: How to handle functions with parameters?

### Real-world Applications
- API response caching
- Expensive computation memoization
- Database query optimization
- Image/resource loading optimization

---

## Complete Task Series Summary

### Skills Demonstrated
1. **Array Manipulation**: Advanced reduce patterns and object transformation
2. **Function Context**: Mastery of `this` binding and explicit context control
3. **Promise Mastery**: Chain analysis, error handling, and async patterns
4. **Advanced Patterns**: Memoization, caching, and performance optimization

### Key JavaScript Concepts Covered
- Functional programming with array methods
- Context binding and execution context
- Promise lifecycle and error recovery
- Closure-based state management
- Asynchronous timing and caching strategies

### Interview Readiness
This task series demonstrates comprehensive understanding of:
- Core JavaScript fundamentals
- Async programming patterns
- Performance optimization techniques
- Problem-solving and debugging skills
- Code evolution and iterative improvement

### Recommended Next Steps
1. Practice implementing similar patterns from scratch
2. Explore more complex memoization scenarios
3. Study Promise-based error handling strategies
4. Implement cache invalidation and cleanup mechanisms
5. Learn about WeakMap-based caching for memory efficiency

---

## Conclusion

The myYandex1 task series provides excellent coverage of essential JavaScript interview topics, from basic array manipulation to advanced async patterns. The progressive difficulty and comprehensive alternative solutions make this an excellent resource for interview preparation and JavaScript mastery.