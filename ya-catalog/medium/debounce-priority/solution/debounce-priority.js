function debounceWithPriority(fn, delay, ctx) {
  let timeoutId = null;
  let lastArgs = null;
  let currentPriority = 0;

  return function(...args) {
    // Extract priority from arguments
    const { cleanedArgs, priority } = extractPriorityFromArgs(args);
    
    // Check if new call should replace current pending call
    if (priority >= currentPriority) {
      // Cancel existing timer if any
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      // Update state
      lastArgs = cleanedArgs;
      currentPriority = priority;
      
      // Set new timer
      timeoutId = setTimeout(() => {
        timeoutId = null;
        currentPriority = 0;
        fn.call(ctx, ...lastArgs);
      }, delay);
    }
    // If priority is lower, ignore the call (do nothing)
  };
}

function extractPriorityFromArgs(args) {
  // Check if last argument is a priority object
  if (args.length > 0) {
    const lastArg = args[args.length - 1];
    
    if (lastArg && 
        typeof lastArg === 'object' && 
        !Array.isArray(lastArg) &&
        'priority' in lastArg &&
        typeof lastArg.priority === 'number' &&
        !isNaN(lastArg.priority)) {
      
      // Extract priority and remove it from arguments
      const priority = Math.max(0, Math.floor(lastArg.priority)); // Ensure non-negative integer
      const cleanedArgs = args.slice(0, -1); // Remove last argument
      
      return { cleanedArgs, priority };
    }
  }
  
  // No valid priority found, default to 0
  return { cleanedArgs: args, priority: 0 };
}

// Enhanced version with additional methods
function debounceWithPriorityAdvanced(fn, delay, ctx) {
  let timeoutId = null;
  let lastArgs = null;
  let currentPriority = 0;

  function debouncedFn(...args) {
    const { cleanedArgs, priority } = extractPriorityFromArgs(args);
    
    if (priority >= currentPriority) {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      lastArgs = cleanedArgs;
      currentPriority = priority;
      
      timeoutId = setTimeout(() => {
        timeoutId = null;
        currentPriority = 0;
        fn.call(ctx, ...lastArgs);
      }, delay);
    }
  }

  // Add cancel method
  debouncedFn.cancel = function() {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
      lastArgs = null;
      currentPriority = 0;
    }
  };

  // Add flush method  
  debouncedFn.flush = function() {
    if (timeoutId && lastArgs) {
      clearTimeout(timeoutId);
      const argsToExecute = lastArgs;
      timeoutId = null;
      lastArgs = null;
      currentPriority = 0;
      fn.call(ctx, ...argsToExecute);
    }
  };

  // Add pending priority query
  debouncedFn.getPendingPriority = function() {
    return timeoutId ? currentPriority : null;
  };

  return debouncedFn;
}

// Pre-ES6 compatible version
function debounceWithPriorityLegacy(fn, delay, ctx) {
  var timeoutId = null;
  var lastArgs = null;
  var currentPriority = 0;

  return function() {
    var args = Array.prototype.slice.call(arguments);
    var extracted = extractPriorityFromArgsLegacy(args);
    var cleanedArgs = extracted.cleanedArgs;
    var priority = extracted.priority;
    
    if (priority >= currentPriority) {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      lastArgs = cleanedArgs;
      currentPriority = priority;
      
      timeoutId = setTimeout(function() {
        timeoutId = null;
        currentPriority = 0;
        fn.apply(ctx, lastArgs);
      }, delay);
    }
  };
}

function extractPriorityFromArgsLegacy(args) {
  if (args.length > 0) {
    var lastArg = args[args.length - 1];
    
    if (lastArg && 
        typeof lastArg === 'object' && 
        Object.prototype.toString.call(lastArg) === '[object Object]' &&
        lastArg.hasOwnProperty('priority') &&
        typeof lastArg.priority === 'number' &&
        !isNaN(lastArg.priority)) {
      
      var priority = Math.max(0, Math.floor(lastArg.priority));
      var cleanedArgs = args.slice(0, -1);
      
      return { cleanedArgs: cleanedArgs, priority: priority };
    }
  }
  
  return { cleanedArgs: args, priority: 0 };
}

module.exports = {
  debounceWithPriority,
  debounceWithPriorityAdvanced,
  debounceWithPriorityLegacy,
  extractPriorityFromArgs
};