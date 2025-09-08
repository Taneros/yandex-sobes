/**
 * throttle.
 * 
 * Напишите функцию throttle(fn, delay, ctx) – «тормозилку», которая возвращает обёртку.
 * вызывающую fn не чаще, чем раз в delay миллисекунд.
 * В качестве контекста исполнения используется ctx.
 * Первый вызов fn всегда должен быть синхронным.
 * Если игнорируемый вызов оказался последним, то он должен выполниться.
 * 

(1)
    сразу fn()
    запускаем таймер

(2)
 timer < delay

    save args

    пропускаем



 timer >= delay

    сбрасываем таймер, запускаем новый
    fn()

(3)



 */

function throttle(fn, delay, ctx) {
  let lastExecution = 0;
  let timeoutId = null;
  let lastArgs = null;

  return function (...args) {
    const now = Date.now();
    lastArgs = args;

    // First call or enough time has passed - execute immediately
    if (!lastExecution || now - lastExecution >= delay) {
      lastExecution = now;
      return fn.call(ctx, ...args);
    }

    // Too soon - schedule delayed execution if not already scheduled
    if (!timeoutId) {
      timeoutId = setTimeout(() => {
        lastExecution = Date.now();
        timeoutId = null;
        fn.call(ctx, ...lastArgs);
      }, delay - (now - lastExecution));
    }
  };
}

// examples

// Example 1: Basic throttling
const log = (msg) => console.log(`${Date.now()}: ${msg}`);
const throttledLog = throttle(log, 1000, null);

throttledLog("A"); // Executes immediately → "1234567890: A"
throttledLog("B"); // Ignored (too soon)
throttledLog("C"); // Ignored (too soon)
// ... 1000ms later → "1234568890: C" (last call executes)

// Example 2: Rapid calls
const throttledFn = throttle(fn, 500, context);
throttledFn("call1"); // Execute immediately
throttledFn("call2"); // Save for later
throttledFn("call3"); // Replace saved call
throttledFn("call4"); // Replace saved call again
// ... 500ms later → execute with 'call4' args

/**
 * 
 
Time:     0ms   100ms  200ms  300ms  500ms  600ms  700ms  1000ms
          |     |      |      |      |      |      |      |
Calls:    A     B      C      D             E      F      
          |     |      |      |      |      |      |      |
Actions:  ✓     ⏰     ⏰     ⏰     ✓      ⏰     ⏰     ✓
          |     |      |      |      |      |      |      |
Execute:  A                          D                     F

Legend:
✓ = Execute immediately
⏰ = Save for later (replace previous saved call)



t=0ms:    Call('A') → Execute immediately (first call)
t=100ms:  Call('B') → Save 'B', start 500ms timer
t=200ms:  Call('C') → Replace saved call with 'C'
t=300ms:  Call('D') → Replace saved call with 'D'
t=500ms:  Timer fires → Execute saved call 'D'
t=600ms:  Call('E') → Execute immediately (enough time passed)
t=700ms:  Call('F') → Save 'F', start 500ms timer
t=1200ms: Timer fires → Execute saved call 'F'


Initial:  { lastExecution: 0, timeoutId: null, lastArgs: null }

Call 'A': { lastExecution: 0, timeoutId: null, lastArgs: null }
          → Execute 'A', update lastExecution = 0

Call 'B': { lastExecution: 0, timeoutId: 123, lastArgs: ['B'] }
          → Too soon, save 'B', set timer

Call 'C': { lastExecution: 0, timeoutId: 123, lastArgs: ['C'] }
          → Too soon, replace with 'C'

Timer:    { lastExecution: 500, timeoutId: null, lastArgs: null }
          → Execute 'C', clear state
 */
