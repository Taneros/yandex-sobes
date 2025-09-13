/**
 * Valid Parentheses
 * 
 * Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', 
 * determine if the input string is valid.
 * 
 * An input string is valid if:
 * 1. Open brackets must be closed by the same type of brackets.
 * 2. Open brackets must be closed in the correct order.
 * 3. Every close bracket has a corresponding open bracket of the same type.
 * 
 * Examples:
 * Input: s = "()"
 * Output: true
 * 
 * Input: s = "()[]{}"
 * Output: true
 * 
 * Input: s = "(]"
 * Output: false
 * 
 * Constraints:
 * 1 <= s.length <= 10^4
 * s consists of parentheses only '()[]{}'.
 */

/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {

  const openBracketTypes = new Set('({[')

  const dictionary = {
    ')': "(",
    ']':'[',
    '}': '{'
  }

  const stack = []

  for (let p of s) {
    // is open bracket type
    if (openBracketTypes.has(p)) {
      stack.push(p)
    } else {
      if(!stack.length) {
        // no bracket to match
        return false
      }

      if(dictionary[p] !== stack.pop()) {
        // closing bracket doesn't have matching pair
        return false
      }

    }
  }

  return stack.length === 0
};

// Test cases for verification
console.log("Testing basic valid cases...");
console.log(isValid("()")); // Should return true
console.log(isValid("()[]{}")); // Should return true
console.log(isValid("{[]}")); // Should return true

console.log("Testing invalid cases...");
console.log(isValid("(]")); // Should return false
console.log(isValid("([)]")); // Should return false
console.log(isValid("[")); // Should return false
console.log(isValid("]")); // Should return false

// Additional test cases
console.log("Testing additional cases...");
console.log(isValid("")); // Should return true (empty string is valid)
console.log(isValid("((()))")); // Should return true
console.log(isValid("([{}])")); // Should return true
console.log(isValid("([{}]")); // Should return false
console.log(isValid("]{}[")); // Should return false