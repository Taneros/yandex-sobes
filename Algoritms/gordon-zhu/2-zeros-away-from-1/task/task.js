/**
 * 
 * 
//write a function that takes a string that may or may not containt 0s and 1s
and returns the numbr of 0s that are within 2 steps of 1
 */

'1000' // 2

'0001' // 2

function zerosWithinTwoStepOfOne(numString) {
  const count = 0

  for(let i = 0; i < numString.length; i++) {
    if(num == 0) {
      const hasOneLeft = numString[numString[i-2] == 1] || numString[numString[i-1] == 1]
      const hasOneRight = numString[numString[i+2] == 1] || numString[numString[i+1] == 1]

      if(hasOneLeft || hasOneRight) {
        count++
      }
    }
  }


  return count
}