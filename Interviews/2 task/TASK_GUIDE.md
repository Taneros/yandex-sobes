# Frontend Interview Task Guide - 4 Core Concepts

## 📝 **Task Overview**
This comprehensive frontend interview task covers 4 essential JavaScript concepts:
1. **Closures** - Function scope and persistent state
2. **Promises** - Asynchronous JavaScript coordination 
3. **Error Handling & Retry Logic** - Network resilience with fetch
4. **DOM Event Handling** - Event delegation patterns

---

## 🔹 **Task 1: Closures (Замыкания)**

### **Initial Guiding Questions**
- What kind of function should `canGetCount` return? 
- What variable do you need to track inside the closure?
- How will you check if the counter has reached the limit?
- Where should the counter variable live?
- How will the inner function access and modify this variable?

### **Theory: Closures**
Closures are a fundamental JavaScript concept where an inner function has access to variables from its outer (enclosing) function's scope, even after the outer function has finished executing.

**Key Concepts:**
- **Lexical Scoping:** Functions have access to variables in their outer scope
- **Persistent State:** Closures can maintain state between function calls
- **Data Privacy:** Variables in the closure are "private" and can't be accessed directly from outside

### **Edge Cases to Consider**
- What happens on the exact limit call vs. calls beyond the limit?
- Should the function work for different counter values?
- How do you handle invalid inputs?

### **Code Guidance & Nudges**
When the off-by-one error occurred:
```javascript
// Issue: Incrementing before checking
counter++
if(counter === count) // This returns "no" one call too early

// Solution options:
// 1. Check before incrementing
// 2. Use > instead of ===
// 3. Increment after the check
```

### **Solution Analysis**

**Your Final Working Solution:**
```javascript
function canGetCount(count) {
  let counter = 0
  
  return function yesNo(){
    counter++

    if(counter > count) {
      return "no"
    }

    return "yes"
  }
}
```

**Alternative Solutions:**

**ES6 Version (Arrow Function):**
```javascript
const canGetCount = (count) => {
  let counter = 0;
  return () => counter++ < count ? "yes" : "no";
};
```

**Pre-ES6 Version:**
```javascript
function canGetCount(count) {
  var counter = 0;
  return function() {
    if (counter >= count) {
      return "no";
    }
    counter++;
    return "yes";
  };
}
```

---

## 🔹 **Task 2: Promises & Asynchronous Coordination**

### **Initial Guiding Questions**
- What's the fundamental problem with random async delays?
- How would you convert callback functions into Promises?
- What are your options for ensuring A-B-C order?
- How will you handle the final output?

### **Theory: Promise Coordination**
Understanding the challenge: Three functions with random delays need to output "A B C" synchronously.

**Key Concepts:**
- **Callback to Promise Conversion** - The core skill of modern JS
- **Promise.allSettled vs Promise.all** - Understanding concurrent execution
- **Result Processing** - Extracting and formatting async results

### **Code Guidance & Nudges**

**Initial Attempt Issues:**
```javascript
// Problem: Trying to promisify the function itself
return new Promise((res, rej) => {res(fn)})

// Guidance: Functions need callbacks - what do they actually need to work?
```

**Breakthrough Moment:**
```javascript
// Correct: Pass resolve as callback
return new Promise((res, rej) => {
  fn(res) // When foo calls callback("A"), it calls resolve("A")
})
```

**Final Output Processing:**
```javascript
// Issue: Promise.allSettled returns result objects
arr.forEach((item) => console.log(item.value)) // Separate lines

// Solution: Transform and join
arr.map(result => result.value).join(' ') // "A B C"
```

### **Solution Analysis**

**Your Final Working Solution:**
```javascript
function promisify(fn) {
  return new Promise((res, rej) => (fn(res)))
}

Promise.allSettled([promisify(foo),promisify(bar),promisify(baz)])
  .then((arr) => console.log(arr.map(result => result.value).join(' ')))
```

**Alternative Solutions:**

**ES6 with Arrow Functions:**
```javascript
const promisify = (fn) => new Promise(resolve => fn(resolve));

Promise.all([promisify(foo), promisify(bar), promisify(baz)])
  .then(results => console.log(results.join(' ')));
```

**Pre-ES6 Version:**
```javascript
function promisify(fn) {
  return new Promise(function(resolve, reject) {
    fn(function(value) {
      resolve(value);
    });
  });
}

Promise.all([promisify(foo), promisify(bar), promisify(baz)])
  .then(function(results) {
    console.log(results.join(' '));
  });
```

**Modern Async/Await:**
```javascript
async function printABC() {
  const results = await Promise.all([
    promisify(foo), promisify(bar), promisify(baz)
  ]);
  console.log(results.join(' '));
}
```

---

## 🔹 **Task 3: Error Handling & Retry Logic**

### **Initial Guiding Questions**
- What exactly does fetch() reject for?
- How will you structure your retry logic?
- What constitutes a 'successful' response?
- When do you throw the final error message?

### **Theory: Network Resilience**
Advanced Promise handling combining error recovery, retry patterns, and fetch API quirks.

**Key Concepts:**
- **Fetch API Behavior:** Only rejects for network errors, not HTTP errors
- **Error Types:** Network errors vs HTTP error status codes  
- **Retry Patterns:** Recursive vs iterative approaches
- **Promise Error Handling:** Unified error handling for different failure types

### **Code Guidance & Nudges**

**Critical Issues Identified:**
```javascript
// Issue 1: Missing counter increment in catch
.catch(function(err) {
  rej(err) // Immediate rejection - no retry for network errors!
})

// Issue 2: Return statement placement
} while (iteration > 0) {
  return [...] // Wrong placement - unreachable code
}

// Issue 3: JSON parsing
res(resp.json()) // Missing promise handling
```

**Debugging Process:**
1. Fixed missing function call: `tryFetch()`
2. Unified error handling for HTTP and network errors
3. Proper counter logic and retry limits
4. JSON promise chain handling

### **Solution Analysis**

**Your Fixed Working Solution:**
```javascript
function get(str) {
  return new Promise((res, rej) => {
    let counter = 0;

    function tryFetch() {
      fetch(str)
        .then(function(resp) {
          if(resp.ok) {
            return resp.json().then(data => res(data));
          } else {
            throw new Error('HTTP Error: ' + resp.status);
          }
        })
        .catch(function(err) {
          counter++;
          if(counter > 5) {
            rej("Заданный URL недоступен");
          } else {
            tryFetch();
          }
        });
    }

    tryFetch();
  });
}
```

**Alternative Solutions:**

**Pre-ES6 Most Concise:**
```javascript
function get(url) {
  return new Promise(function(resolve, reject) {
    var attempts = 0;
    
    function tryFetch() {
      fetch(url).then(function(response) {
        if (response.ok) {
          response.json().then(resolve);
        } else {
          throw new Error();
        }
      }).catch(function() {
        if (++attempts > 5) {
          reject("Заданный URL недоступен");
        } else {
          tryFetch();
        }
      });
    }
    
    tryFetch();
  });
}
```

**Modern Async/Await:**
```javascript
async function get(url) {
  let attempts = 0;
  
  while (attempts <= 5) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return await response.json();
      }
      throw new Error(`HTTP ${response.status}`);
    } catch (error) {
      attempts++;
      if (attempts > 5) {
        throw new Error("Заданный URL недоступен");
      }
    }
  }
}
```

---

## 🔹 **Task 4: DOM Event Handling & Event Delegation**

### **Initial Guiding Questions**
- Why use event delegation instead of direct binding?
- How does event bubbling help here?
- How do you identify the clicked element?
- What about non-div elements in the structure?

### **Theory: Event Delegation**
Event delegation leverages event bubbling to handle events efficiently on dynamic content.

**Key Concepts:**
- **Event Delegation** vs Direct Event Binding
- **Event Bubbling** and Event Propagation  
- **Event Target** vs **Current Target**
- **Performance Considerations**

### **Code Guidance & Nudges**

**Issues Identified:**
```javascript
// Issue 1: Missing event type parameter
rootDiv.addEventListener(function(event) { // Missing 'click'

// Issue 2: Wrong property for element type  
if(event.target.type === 'div') // Should be tagName

// Issue 3: Case sensitivity
if(event.target.tagName === 'div') // Should be 'DIV'
```

**Debugging Process:**
1. Added missing 'click' event type
2. Changed from `type` to `tagName` property
3. Fixed case sensitivity (HTML tagNames are uppercase)
4. Removed unnecessary event propagation control

### **Solution Analysis**

**Your Final Working Solution:**
```javascript
const rootDiv = document.getElementById("root");

rootDiv.addEventListener('click', function(event) {
  if(event.target.tagName === 'DIV') {
    console.log(event.target.id);
  }
});
```

**Alternative Solutions:**

**ES6 Arrow Function:**
```javascript
const root = document.getElementById("root");
root.addEventListener('click', (e) => {
  if (e.target.tagName === 'DIV') {
    console.log(e.target.id);
  }
});
```

**Pre-ES6 Most Concise:**
```javascript
document.getElementById("root").addEventListener('click', function(e) {
  e.target.tagName === 'DIV' && console.log(e.target.id);
});
```

**jQuery Version:**
```javascript
$('#root').on('click', 'div', function() {
  console.log(this.id);
});
```

**Alternative Vanilla Approaches:**
```javascript
// Using matches()
root.addEventListener('click', e => {
  if (e.target.matches('div')) console.log(e.target.id);
});

// Using nodeName (alternative to tagName)
root.addEventListener('click', e => {
  if (e.target.nodeName === 'DIV') console.log(e.target.id);
});
```

---

## 🎯 **Key Interview Discussion Points**

### **Technical Concepts Mastered:**
1. **Closure Patterns** - State management and data privacy
2. **Async Coordination** - Promise conversion and result aggregation
3. **Error Recovery** - Network resilience and retry strategies  
4. **Event Optimization** - Performance through delegation

### **Problem-Solving Skills Demonstrated:**
- **Iterative Debugging** - Working through logical errors systematically
- **Pattern Recognition** - Understanding when to apply different approaches
- **Edge Case Awareness** - Considering failure scenarios and boundary conditions
- **Code Evolution** - Improving solutions through multiple iterations

### **Production-Ready Patterns:**
- **Closures** for module patterns and data encapsulation
- **Promise coordination** for complex async workflows
- **Retry logic** for network resilience in real applications
- **Event delegation** for performance in dynamic UIs

### **Interview Readiness:**
This task sequence demonstrates mastery of core frontend concepts essential for senior-level positions. The progression from basic concepts to complex coordination shows readiness for real-world development challenges.