/**
 * 
 * 
 * 
Given two strings s and t, return true if t is an anagram of s, and false otherwise.

Example 1:

Input: s = "anagram", t = "nagaram"

Output: true

Example 2:

Input: s = "rat", t = "car"

Output: false

 

Constraints:

1 <= s.length, t.length <= 5 * 104
s and t consist of lowercase English letters.
 

Follow up: What if the inputs contain Unicode characters? How would you adapt your solution to such a case?



inp: s, t

edge: empty => return false
  case sens



condition:
  freq elem of s = freq of elem t


impl:

map new Map 

loop t 

  map.has(t)
   ? no => map.add(t, 1)


a
map.has(1)
   ? no => map.add(t, 1)


garam


out: boolean
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    
  if(s.length !== t.length) {
    return false
  }

  const tMap = new Map()

  for (let ch of t.toLocaleLowerCase()) {
    let tMapVal = tMap.get(ch)
    //exists
    if(tMapVal) {
      tMap.set(ch, ++tMapVal)
      continue
    }
    // not exist
    tMap.set(ch, 1)
  }
  
  for (let ch of s.toLocaleLowerCase()) {
    let tMapVal = tMap.get(ch)
    
    if(tMapVal === undefined) {
      return false
    }

    if(--tMapVal > 0) {
      tMap.set(ch, tMapVal)
    } else {
      tMap.delete(ch)
    }
  }

  if(tMap.size === 0) {
    return true
  } 

  return false

};

// isAnagram("", "sdf") //false
// isAnagram("", "") //true
// isAnagram("asd", "asd") //true