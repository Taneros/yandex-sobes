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
var isValid = function(s) {
    // Use a stack to track opening brackets
    const stack = [];
    
    // Map of closing brackets to their corresponding opening brackets
    const bracketMap = {
        ')': '(',
        '}': '{',
        ']': '['
    };
    
    // Iterate through each character in the string
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        // If it's an opening bracket, push to stack
        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } 
        // If it's a closing bracket
        else if (char in bracketMap) {
            // If stack is empty or brackets don't match, return false
            if (stack.length === 0 || stack.pop() !== bracketMap[char]) {
                return false;
            }
        }
    }
    
    // If stack is empty, all brackets were matched
    return stack.length === 0;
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