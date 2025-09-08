/**
 * 
 * 
 * 
Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.

 

Example 1:

Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
Example 2:

Input: nums = [3,2,4], target = 6
Output: [1,2]
Example 3:

Input: nums = [3,3], target = 6
Output: [0,1]
 

Constraints:

2 <= nums.length <= 104
-109 <= nums[i] <= 109
-109 <= target <= 109
Only one valid answer exists.
 

Follow-up: Can you come up with an algorithm that is less than O(n2) time complexity?


i: fn(numArray, target)


e: same element twice?

condition: num + num = target?

impl:

create map {num: index}

loop numArray
  
  map has target - num 

    ? true => return [curr index, map index]
    
    map add {num : index}


    
o: [num, num]

 */


/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    
  const numsMap = new Map()

  for (let index = 0; index < nums.length; index++)  {
    // complement
    const complement = target - nums[index]

    // if comp exist 
    if(numsMap.has(complement)) {
      return [numsMap.get(complement), index]
    }
    
    // else add
    numsMap.set(nums[index], index)
  }

  return []

};