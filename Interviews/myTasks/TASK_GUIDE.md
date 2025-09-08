# Array Algorithms & Object Navigation Task Guide

## 📝 **Task Overview**
This task covers two fundamental algorithmic concepts commonly tested in frontend interviews:
1. **Array Maximum Finding** - Finding two largest values with multiple approaches
2. **Object Path Navigation** - Dynamic property access via string paths

---

## 🔹 **Task 1: Finding Two Maximum Values in Array**

### **Initial Guiding Questions**
- What happens with different array scenarios (duplicates, negative numbers)?
- How might you approach the comparison logic?
- Could you solve this in a single pass?
- What about efficiency considerations?

### **Theory: Array Algorithms & Edge Cases**
This type of question evaluates:
- **Single-pass efficiency** vs multiple-pass approaches
- **Edge case handling** (duplicates, negative numbers, small arrays)
- **Variable management** in iterative algorithms
- **Comparison logic** and state tracking

### **Mathematical Clarification**
When we talk about "maximum" values, this refers to **numerical value**, not positive vs negative categorization:
- Array `[-1, -5, -3, -2]` → maximums are `[-1, -2]`
- Array `[-10, 5, -2, 3]` → maximums are `[5, 3]`

### **Code Guidance & Nudges**

**Initial Bubble Sort Approach:**
```javascript
// Issue: Only one pass through array
for(var i = 0; i < arr.length - 1; i++) {
  if(arr[i] > arr[i + 1]) {
    [arr[i + 1], arr[i]] = [arr[i], arr[i+1]]
  }
}
// Question: Will one pass guarantee top 2 elements in final positions?
```

**Optimization Discovery:**
- **Theory Provided:** In bubble sort, after k passes, the k largest elements are in their final positions
- **For your problem:** Only need 2 passes to position top 2 elements
- **Optimization:** Changed from `iteration = arr.length` to `iteration = 2`

**Syntax Debugging:**
```javascript
// Issue: Return statement inside loop
} while (iteration > 0) {
  return [...] // Wrong placement - unreachable code
}

// Fix: Move return outside loop
} while (iteration > 0)
return [arr[arr.length - 1], arr[arr.length - 2]]
```

### **Algorithm Evolution & Solutions**

**Your First Working Solution (Optimized Bubble Sort):**
```javascript
function getTwoMax(arr) {
  var iteration = 2; // Only need 2 passes

  do {
    for (var i = 0; i < arr.length - 1; i++) {
      if (arr[i] > arr[i + 1]) {
        [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]
      }
    }
    iteration--
  } while (iteration > 0)

  return [arr[arr.length - 1], arr[arr.length - 2]]
}
```

**Your Optimized Solution (Single Pass Tracking):**
```javascript
function getTwoMax(arr) {
  var max1 = -Infinity, max2 = -Infinity, i = 0;

  for (; i < arr.length; i++) {
    if (arr[i] > max1) {
      max2 = max1
      max1 = arr[i]
    } else if (arr[i] > max2) {
      max2 = arr[i]
    };
  }
  return [max1, max2];
}
```

**Step-by-Step Execution Example:**
Given array: `[1, -3, -1, 0, 6, 4, 2]`

```
Initial: max1 = -Infinity, max2 = -Infinity

i=0, arr[0]=1:   1 > -Infinity → max2=-Infinity, max1=1
i=1, arr[1]=-3:  -3 > 1? No, -3 > -Infinity? Yes → max2=-3
i=2, arr[2]=-1:  -1 > 1? No, -1 > -3? Yes → max2=-1
i=3, arr[3]=0:   0 > 1? No, 0 > -1? Yes → max2=0
i=4, arr[4]=6:   6 > 1? Yes → max2=1, max1=6 (old max1 becomes max2)
i=5, arr[5]=4:   4 > 6? No, 4 > 1? Yes → max2=4
i=6, arr[6]=2:   2 > 6? No, 2 > 4? No → no changes

Final Result: [6, 4] ✅
```

### **Complexity Analysis**

**Your Bubble Sort Approach:**
- **Time Complexity:** O(2n) = O(n) - Two passes through array
- **Space Complexity:** O(1) - Constant extra space
- **Modifies original:** Yes

**Your Single Pass Approach:**
- **Time Complexity:** O(n) - One pass through array  
- **Space Complexity:** O(1) - Constant extra space
- **Modifies original:** No

**Big O Explanation:**
```
O(2n) = O(n) means:
- O(2n): Your algorithm does 2×n operations
- O(n): Standard single-pass does n operations
- Both are "linear time complexity" - same performance category
- Constants don't matter in Big O notation
- Both scale linearly with input size
```

### **Alternative Solutions for Comparison**

**ES6 Arrow Function:**
```javascript
const getTwoMax = (arr) => {
  let max1 = -Infinity, max2 = -Infinity;
  
  for (const num of arr) {
    if (num > max1) {
      max2 = max1;
      max1 = num;
    } else if (num > max2) {
      max2 = num;
    }
  }
  
  return [max1, max2];
};
```

**Built-in Methods Approach:**
```javascript
// ES6 - Clean but less efficient O(n log n)
const getTwoMax = (arr) => {
  const sorted = [...arr].sort((a, b) => b - a);
  return [sorted[0], sorted[1]];
};
```

**Functional Reduce Approach:**
```javascript
const getTwoMax = (arr) => 
  arr.reduce(([max1, max2], curr) => 
    curr > max1 ? [curr, max1] : 
    curr > max2 ? [max1, curr] : [max1, max2], 
    [-Infinity, -Infinity]
  );
```

### Pre-ES6 Solutions

**Traditional Function (Optimized):**
```javascript
function getTwoMax(arr) {
  var max1 = -Infinity;
  var max2 = -Infinity;
  
  for (var i = 0; i < arr.length; i++) {
    var num = arr[i];
    if (num > max1) {
      max2 = max1;
      max1 = num;
    } else if (num > max2) {
      max2 = num;
    }
  }
  
  return [max1, max2];
}
```

**Array.prototype Methods (Compatible):**
```javascript
function getTwoMax(arr) {
  var sorted = arr.slice().sort(function(a, b) { return b - a; });
  return [sorted[0], sorted[1]];
}
```

**Manual Iteration (Most Compatible):**
```javascript
function getTwoMax(arr) {
  if (arr.length < 2) return [arr[0] || -Infinity, -Infinity];
  
  var max1 = Math.max(arr[0], arr[1]);
  var max2 = Math.min(arr[0], arr[1]);
  
  for (var i = 2; i < arr.length; i++) {
    if (arr[i] > max1) {
      max2 = max1;
      max1 = arr[i];
    } else if (arr[i] > max2) {
      max2 = arr[i];
    }
  }
  
  return [max1, max2];
}
```

---

## 🔹 **Task 2: Object Path Navigation**

### **Initial Guiding Questions**
- How do you break down the path string?
- What about the traversal process?
- What are the different ways to access object properties in JavaScript?
- What about edge cases like empty paths or invalid properties?

### **Theory: Dynamic Property Access**
This type of question evaluates:
- **Dynamic property access** vs static access
- **String parsing** and iteration
- **Error handling** for invalid paths
- **Object traversal** patterns

### **Code Guidance & Nudges**

**Initial Recursive Attempt Issues:**
```javascript
// Problem 1: forEach doesn't return values
strArr.forEach((key, index) => {
  return innerObjOrValue // This doesn't affect function return!
});

// Problem 2: Recursive call results lost
getByPath(strArr.slice(index), innerObjOrValue) // Result not captured

// Problem 3: Function returns undefined
// No explicit return statement for the overall function
```

**Learning Moment - Return Behavior:**
Memory lesson reinforced: "Return statements inside Array.prototype.forEach do not affect the enclosing function's return value"

**Iterative Approach Development:**
```javascript
// Evolution 1: Syntax errors
for(; i > strArr.length; i++) // Wrong direction
typeof innerObjOrValue // Variable not defined

// Evolution 2: Variable issues  
for(; i < strArr.length; i++) // Better direction
// Still missing variable declarations

// Evolution 3: Logic improvements
for(var i = 0; i < strArr.length; i++) // Proper initialization
if(typeof obj[strArr[i]] === 'object'...) // Correct property access
obj = obj[strArr[i]]; // State tracking!
```

### **Debugging Journey**

**Key Breakthroughs:**
1. **Variable Declaration:** Added `var i = 0` for proper loop initialization
2. **State Tracking:** Understanding `obj = obj[strArr[i]]` for "walking" through object
3. **Property Access:** Using `obj[strArr[i]]` instead of trying to access with numbers
4. **Return Logic:** Adding fallback `return undefined` for edge cases

### **Solution Analysis**

**Your Final Working Solution:**
```javascript
function getByPath(str, obj) {
  const strArr = str.split('.')

  for(var i = 0; i < strArr.length; i++){
    if(typeof obj[strArr[i]] === 'object' && typeof obj[strArr[i]] !== null) {
      obj = obj[strArr[i]];
      continue
    } else {
      return obj[strArr[i]]
    }
  }
  return undefined
}
```

**Algorithm Walkthrough:**
Given: `getByPath('a.b.c', obj)` where `obj = {a: {b: {c: 'privet'}}}`

```
1. strArr = ['a', 'b', 'c']
2. i=0: obj['a'] is object → obj = obj.a = {b: {c: 'privet'}}
3. i=1: obj['b'] is object → obj = obj.b = {c: 'privet'}  
4. i=2: obj['c'] is not object → return obj['c'] = 'privet'
```

### **Alternative Solutions**

**ES6 Reduce Approach:**
```javascript
const getByPath = (path, obj) => {
  return path.split('.').reduce((current, key) => {
    return current && current[key];
  }, obj);
};
```

**Pre-ES6 Most Concise:**
```javascript
function getByPath(path, obj) {
  var keys = path.split('.'), i = 0;
  for (; i < keys.length && obj; i++) obj = obj[keys[i]];
  return obj;
}
```

**Recursive Solution:**
```javascript
function getByPath(path, obj) {
  const keys = path.split('.');
  
  function traverse(obj, keyIndex) {
    if (keyIndex >= keys.length) return obj;
    if (!obj || typeof obj !== 'object') return undefined;
    return traverse(obj[keys[keyIndex]], keyIndex + 1);
  }
  
  return traverse(obj, 0);
}
```

**Modern with Optional Chaining:**
```javascript
const getByPath = (path, obj) => 
  path.split('.').reduce((acc, key) => acc?.[key], obj);
```

**Error-Safe with Try-Catch:**
```javascript
function getByPath(path, obj) {
  try {
    return path.split('.').reduce((o, key) => o[key], obj);
  } catch (e) {
    return undefined;
  }
}
```

---

## 🎯 **Key Interview Discussion Points**

### **Algorithm Comparison Table**

| Approach | Time | Space | Modifies Original | Readability |
|----------|------|-------|------------------|-------------|
| Your Bubble Sort | O(n) | O(1) | Yes | High |
| Your Single Pass | O(n) | O(1) | No | High |
| Sort Method | O(n log n) | O(n) | No | Very High |
| Reduce Functional | O(n) | O(1) | No | Medium |

### **Problem-Solving Skills Demonstrated**

**Array Maximum Task:**
1. **Algorithm Evolution** - From O(n²) bubble sort to O(n) optimized approach
2. **Complexity Understanding** - Learning Big O equivalencies 
3. **Edge Case Handling** - Proper handling of negative numbers
4. **Multiple Approaches** - Exploring different algorithmic patterns

**Object Navigation Task:**
1. **Debugging Persistence** - Working through multiple broken attempts
2. **Paradigm Switching** - From recursive to iterative thinking
3. **State Management** - Understanding object reference tracking
4. **Error Handling** - Adding proper fallback returns

### **Real-World Applications**

**Array Algorithms:**
- Data analysis and statistics calculations
- Performance monitoring (finding outliers)
- Recommendation systems (top-N selections)
- Game development (leaderboards)

**Object Path Navigation:**
- Configuration management systems
- Dynamic form field access
- API data extraction
- State management in frameworks
- Template engines and data binding

### **Interview Readiness Indicators**
- **Problem Decomposition:** Breaking complex problems into manageable parts
- **Algorithm Optimization:** Understanding when and how to improve efficiency
- **Code Quality:** Writing readable, maintainable solutions
- **Edge Case Awareness:** Considering boundary conditions and error scenarios
- **Multiple Solution Paths:** Demonstrating flexibility in problem-solving approaches

**Outstanding demonstration of algorithmic thinking and iterative problem-solving!** 🚀