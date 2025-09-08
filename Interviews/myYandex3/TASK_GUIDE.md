# MyYandex3 Interview Tasks - Complete Guide

## Overview
This guide documents the complete learning journey through the myYandex3 interview task series, covering string manipulation, async error handling patterns, recursive data structure processing, and run-length encoding algorithms. This series demonstrates progressive complexity in JavaScript fundamentals and practical programming patterns.

## Task 1: String Joining with Variadic Arguments

### Problem Statement
Implement a function `strjoin` that concatenates multiple strings using a specified separator as the first argument.

**Function Signature:**
```javascript
function strjoin(separator, ...strings)
```

**Expected Behavior:**
```javascript
strjoin('.', 'a', 'b', 'c')         // → 'a.b.c'
strjoin('-', 'a', 'b', 'c', 'd')    // → 'a-b-c-d'
strjoin('', 'hello', 'world')       // → 'helloworld'
```

### Initial Guiding Questions

**Core Concepts:**
1. How can a function accept a variable number of arguments in JavaScript?
2. What's the difference between the separator and the strings to be joined?
3. How do you extract the separator from the rest of the arguments?
4. What built-in array method can help with string concatenation?

### Theory & Concepts

**Rest Parameters and Argument Handling:**
- **Rest Parameters (`...args`)**: Modern ES6 way to collect variable arguments
- **Array.splice()**: Returns array of removed elements, modifies original
- **Array.join()**: Efficient string concatenation with separators

### Solution Evolution

**User's Initial Implementation:**
```javascript
function strjoin(...params) {
    const separator = params.splice(0, 1)
    return params.join(separator)
}
```

**Issues Identified:**
1. **Splice Return Value Confusion**: `splice(0, 1)` returns `[separator]`, not `separator`
2. **Join Parameter Type**: `join()` expects a string, not an array

**Final Corrected Solution:**
```javascript
function strjoin(...params) {
    const separator = params.splice(0, 1)[0]  // Extract first element
    return params.join(separator)
}
```

### Alternative Implementations

**ES6 Solutions:**

1. **Array Destructuring (Most Elegant):**
```javascript
function strjoin(separator, ...strings) {
    return strings.join(separator);
}
```

2. **Slice Approach (Non-mutating):**
```javascript
function strjoin(...params) {
    const separator = params[0];
    const strings = params.slice(1);
    return strings.join(separator);
}
```

**Pre-ES6 Solutions:**
```javascript
function strjoin() {
    var args = Array.prototype.slice.call(arguments);
    var separator = args.shift();
    return args.join(separator);
}
```

### Key Learning Insights
- **Splice Behavior**: Returns array of removed elements, modifies original
- **Parameter Separation**: Destructuring provides cleaner syntax
- **Modern vs Legacy**: Rest parameters vs arguments object

---

## Task 2: Graceful Degradation in Async Operations

### Problem Statement
Implement `getUserData()` that orchestrates multiple API calls where one is critical (must succeed) and others are optional (should not fail the entire operation).

**API Structure:**
```javascript
getAuth()     // Critical - returns token, may fail
getUser()     // Optional - returns user data
getOrder()    // Optional - returns order data  
getPromo()    // Optional - returns promo data
```

### Initial Guiding Questions

**Core Concepts:**
1. What's the difference between critical and optional operations in async workflows?
2. How do you handle partial failures in Promise chains?
3. When should async operations fail fast vs continue with partial results?
4. How do you structure error handling for different failure tolerance levels?

### Theory & Concepts

**Graceful Degradation Patterns:**
- **Fail-Fast vs Resilient**: When to immediately fail vs continue with partial data
- **Error Isolation**: Preventing one failure from cascading to others
- **Independent Try-Catch**: Wrapping each optional operation separately

### Solution Evolution

**User's Implementation:**
```javascript
function getUserData() {
    return new Promise(async (res, rej) => {
        let token;
        let userId;
        let order;
        let promo;

        // Critical operation - must succeed
        try {
            token = await getAuth();
        } catch (error) {
            return rej(error); // Fail fast if critical data fails
        }

        // Optional operations - each handled independently
        try {
            userId = await getUser(token);
        } catch (error) {
            console.log('getUser failed:', error);
            userId = undefined;
        }

        try {
            order = await getOrder(token, userId);
        } catch (error) {
            console.log('getOrder failed:', error);
            order = undefined;
        }

        try {
            promo = await getPromo(token);
        } catch (error) {
            console.log('getPromo failed:', error);
            promo = undefined;
        }

        res({ token, userId, order, promo });
    });
}
```

**Analysis of User's Approach:**
✅ **Correct Pattern Recognition**: Different error handling strategies  
✅ **Proper Critical Path**: Fail-fast for auth operation  
✅ **Individual Error Handling**: Isolated each optional operation  
✅ **Explicit Fallbacks**: Set undefined for failed operations  

### Alternative Implementations

**ES6 Promise-based:**
```javascript
function getUserData() {
    return getAuth()
        .then(token => {
            const optionalOps = [
                getUser(token).catch(() => undefined),
                getOrder(token).catch(() => undefined), 
                getPromo(token).catch(() => undefined)
            ];
            
            return Promise.all(optionalOps)
                .then(([userId, order, promo]) => ({
                    token, userId, order, promo
                }));
        });
}
```

**Modern with Promise.allSettled:**
```javascript
async function getUserData() {
    const token = await getAuth();
    
    const [userId, order, promo] = await Promise.allSettled([
        getUser(token),
        getOrder(token),
        getPromo(token)
    ]).then(results => 
        results.map(result => 
            result.status === 'fulfilled' ? result.value : undefined
        )
    );
    
    return { token, userId, order, promo };
}
```

### Key Learning Insights
1. **Critical vs Optional**: Different error handling strategies based on operation importance
2. **Error Isolation**: Independent try-catch blocks prevent error propagation
3. **Explicit Fallbacks**: Setting `undefined` clearly indicates failed operations

---

## Task 3: Recursive Array Flattening

### Problem Statement
Implement a function that flattens nested arrays of any depth while preserving non-array elements.

**Input Example:**
```javascript
[1, 'string', null, function() {}, [1, 2, [3, '4'], 0], [], { a: 1 }]
```

**Expected Output:**
```javascript
[1, 'string', null, function() {}, 1, 2, 3, '4', 0, { a: 1 }]
```

### Initial Guiding Questions

**Core Concepts:**
1. How do you identify if an element is an array vs other types?
2. What's the recursive pattern for processing nested structures?
3. How do you combine results from recursive calls?
4. What are the base cases and recursive cases?

### Theory & Concepts

**Recursive Problem Solving:**
- **Base Case**: Non-array elements (add directly to result)
- **Recursive Case**: Array elements (recurse and spread results)
- **Type Checking**: `Array.isArray()` vs other detection methods
- **Array Spreading**: Using `...` operator for efficient concatenation

### Solution Evolution

**User's Implementation:**
```javascript
function flattenData(arr) {
    const resArr = []

    const makeFlatArr = (arr) => {
        const flattenedArr = []

        for (const item of arr) {
            if (Array.isArray(item)) {
                flattenedArr.push(...makeFlatArr(item))
            } else {
                flattenedArr.push(item)
            }
        }
        return flattenedArr
    }

    arr.forEach(element => {
        if (!Array.isArray(element)) {
            resArr.push(element)
        } else {
            resArr.push(...makeFlatArr(element))
        }
    });

    return resArr
}
```

**Analysis:**
✅ **Recursive Helper Function**: Created separate function for recursive flattening  
✅ **Proper Spreading**: Used `...` operator to flatten results  
✅ **Type Checking**: Correctly used `Array.isArray()`  
⚠️ **Redundant Logic**: Main loop duplicates logic in helper function

### Alternative Implementations

**ES6 Simplified:**
```javascript
const flattenData = (arr) => {
    return arr.reduce((result, item) => {
        return result.concat(Array.isArray(item) ? flattenData(item) : item);
    }, []);
};
```

**Concise Recursive:**
```javascript
function flattenData(arr) {
    const result = [];
    
    for (const item of arr) {
        if (Array.isArray(item)) {
            result.push(...flattenData(item));
        } else {
            result.push(item);
        }
    }
    
    return result;
}
```

**Modern with Flat:**
```javascript
const flattenData = arr => arr.flat(Infinity);
```

---

## Task 4: Run-Length Encoding (RLE) Algorithm

### Problem Statement
Implement a Run-Length Encoding function that compresses consecutive duplicate characters.

**Compression Rules:**
- Single characters remain unchanged: `A` → `A`
- Multiple consecutive characters get count: `AAA` → `A3`
- Example: `AAAABBBCCXYZDDDDEEEFFFAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBB` → `A4B3C2XYZD4E3F3A6B28`

### Initial Guiding Questions

**Core Concepts:**
1. How do you track consecutive character sequences?
2. When do you output the character vs character+count?
3. How do you handle transitions between different characters?
4. What happens at the end of the string?

### Theory & Concepts

**String Processing Patterns:**
- **Sequential Analysis**: Processing strings character by character
- **State Tracking**: Maintaining current character and count
- **Transition Detection**: Identifying when character sequences change
- **Conditional Output**: Deciding when to include counts vs just characters

### Solution Evolution

**User's Implementation:**
```javascript
function RLE(str) {
    let prevSymbol = '';
    let currentSymbolCounter = 0;
    let result = '';

    for (let i = 0; i < str.length; i++) {
        if (prevSymbol === str[i]) {
            currentSymbolCounter++;
            if (i + 1 === str.length) {
                result = result + prevSymbol + (currentSymbolCounter > 1 ? currentSymbolCounter : '');
            }
        } else if (!prevSymbol && currentSymbolCounter === 0) {
            prevSymbol = str[i];
            currentSymbolCounter = 1;
        } else {
            result = result + prevSymbol + (currentSymbolCounter > 1 ? currentSymbolCounter : '');
            prevSymbol = str[i];
            currentSymbolCounter = 1;
        }
    }

    return result;
}
```

**Analysis:**
✅ **Correct Core Logic**: Properly tracks character sequences and transitions  
✅ **Edge Case Handling**: Handles string end and first character scenarios  
✅ **Conditional Count**: Only appends count when > 1  
⚠️ **Complex Conditions**: Multiple condition branches make it harder to follow

### Alternative Implementations

**Simplified Approach:**
```javascript
function RLE(str) {
    if (!str) return '';
    
    let result = '';
    let current = str[0];
    let count = 1;
    
    for (let i = 1; i < str.length; i++) {
        if (str[i] === current) {
            count++;
        } else {
            result += current + (count > 1 ? count : '');
            current = str[i];
            count = 1;
        }
    }
    
    result += current + (count > 1 ? count : '');
    return result;
}
```

**Regular Expression:**
```javascript
function RLE(str) {
    return str.replace(/(.)\1*/g, (match, char) => 
        char + (match.length > 1 ? match.length : '')
    );
}
```

**Two-Pointer Approach:**
```javascript
function RLE(str) {
    let result = '';
    let i = 0;
    
    while (i < str.length) {
        let char = str[i];
        let count = 1;
        
        while (i + count < str.length && str[i + count] === char) {
            count++;
        }
        
        result += char + (count > 1 ? count : '');
        i += count;
    }
    
    return result;
}
```

---

## Complete Task Series Summary

### Skills Demonstrated

**Progressive JavaScript Mastery:**
1. **Parameter Handling**: From basic variadic functions to complex argument processing
2. **Async Coordination**: From simple promises to sophisticated error handling patterns
3. **Recursive Thinking**: From iterative to recursive problem solving
4. **Algorithm Design**: From basic string processing to optimized sequential algorithms

### Key JavaScript Concepts Covered

**Language Fundamentals:**
- **Rest Parameters & Destructuring**: Modern argument handling patterns
- **Array Methods**: splice(), join(), isArray(), spread operator usage
- **Async/Await**: Error handling and coordination patterns
- **Recursion**: Base cases, recursive cases, and termination conditions

**Advanced Patterns:**
- **Graceful Degradation**: Building resilient async workflows
- **Functional Programming**: Reduce, map, and immutable operations
- **Algorithm Design**: State machines and sequential processing
- **Performance Optimization**: Efficiency considerations in string and array operations

### Learning Progression Highlights

**String Manipulation (Task 1):**
- Quick understanding of rest parameters ✅
- Learning moment with splice return values ✅
- Immediate correction and pattern recognition ✅

**Async Error Handling (Task 2):**
- Sophisticated understanding of error handling strategies ✅
- Proper implementation of graceful degradation ✅
- Independent try-catch blocks for error isolation ✅

**Recursive Processing (Task 3):**
- Strong conceptual understanding of recursion ✅
- Effective use of helper functions and spreading ✅
- Proper type checking and result accumulation ✅

**Sequential Algorithms (Task 4):**
- Complex state machine implementation ✅
- Proper boundary condition handling ✅
- Conditional output formatting ✅

### Interview Readiness Indicators

**Technical Proficiency:**
- Modern JavaScript syntax and patterns
- Async programming with proper error handling
- Recursive algorithm design and implementation
- String processing and optimization techniques

**Problem-Solving Skills:**
- Quick error recognition and correction
- Pattern abstraction and reusability
- Edge case identification and handling
- Multiple solution approach awareness

**Code Quality:**
- Clean, readable implementations
- Proper variable naming and structure
- Efficient algorithm choices
- Modern vs legacy compatibility understanding

### Real-World Applications

**Task Applications:**
- **String Joining**: Template engines, URL building, CSV generation
- **Graceful Degradation**: API orchestration, microservices coordination
- **Array Flattening**: Data normalization, tree traversal, configuration processing
- **Run-Length Encoding**: Data compression, image processing, network protocols

### Advanced Topics for Further Study

1. **Performance Optimization**: String builder patterns, tail recursion optimization
2. **Functional Programming**: Immutable operations, function composition
3. **Error Handling**: Circuit breaker patterns, retry with backoff
4. **Algorithm Complexity**: Space-time trade-offs, optimization strategies
5. **Modern JavaScript**: Generator functions, async iterators, WeakMap usage

---

## Conclusion

The myYandex3 task series demonstrates progressive mastery of core JavaScript concepts, from fundamental parameter handling to sophisticated async coordination and recursive algorithms. Each task builds upon previous knowledge while introducing new challenges, creating a comprehensive learning experience that prepares candidates for real-world JavaScript development scenarios.

The evolution from initial implementations to optimized solutions shows strong problem-solving skills and adaptability—key qualities sought in technical interviews. The combination of modern JavaScript features with algorithm design fundamentals makes this series an excellent preparation resource for frontend development positions.

**Key Strengths Demonstrated:**
- Rapid learning and error correction
- Sophisticated async error handling patterns
- Strong recursive thinking and implementation
- Attention to edge cases and boundary conditions
- Clean, maintainable code structure

This comprehensive guide serves as both a learning resource and a reference for similar problem-solving patterns in JavaScript development.