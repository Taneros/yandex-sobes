/**
 * Group Anagrams
 * 
 * Given an array of strings strs, group the anagrams together. You can return the answer in any order.
 * An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase,
 * typically using all the original letters exactly once.
 * 
 * Examples:
 * Input: strs = ["eat","tea","tan","ate","nat","bat"]
 * Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
 * 
 * Input: strs = [""]
 * Output: [[""]]
 * 
 * Input: strs = ["a"]
 * Output: [["a"]]
 * 
 * Constraints:
 * 1 <= strs.length <= 10^4
 * 0 <= strs[i].length <= 100
 * strs[i] consists of lowercase English letters.
 * 
 * Initial thoughts:
 * - Need to group words that are anagrams of each other
 * - Anagrams have the same characters with the same frequencies
 * - Could use sorting or character counting to identify anagram groups
 * - Need to create groups efficiently
 * 
 
Example 1:

Input: strs = ["eat","tea","tan","ate","nat","bat"]

Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

Explanation:

There is no string in strs that can be rearranged to form "bat".
The strings "nat" and "tan" are anagrams as they can be rearranged to form each other.
The strings "ate", "eat", and "tea" are anagrams as they can be rearranged to form each other.
Example 2:

Input: strs = [""]

Output: [[""]]

Example 3:

Input: strs = ["a"]

Output: [["a"]]

 
Constraints:

1 <= strs.length <= 104
0 <= strs[i].length <= 100
strs[i] consists of lowercase English letters.






i: str[]


e: empty => anagram too 


condition: str is anagram

impl:

map {str canon: []}

result = []

helper getCanonical => str.split().sort().join('')

for str of str[]

    key canonical

    if(map.has) 
        map key . push str
    else 
        new val [str] 

        map.set(key) . val = 
    


for([key val ] of map) {
    push result
    }
    




o: str[][]

 */
function groupAnagrams(strs) {
    const strMap = new Map()

    const resultStrs = []

    const getCanonical = (str) => str.split('').sort().join('')

    for(let str of strs) {

        const key = getCanonical(str)

        const valueByKey = strMap.get(key)

        if(Array.isArray(valueByKey)) {
            valueByKey.push(str)
            strMap.set(key, valueByKey)
        } else {
            strMap.set(key, [str])
        }


    }


    for(const value of strMap.values() ) {
        resultStrs.push(value)
    }

    return resultStrs
}

// groupAnagrams(["eat","tea","tan","ate","nat","bat"])