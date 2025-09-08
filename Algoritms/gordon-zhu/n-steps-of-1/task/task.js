/**
 * 
 * write a functin
 * that takes a positive integer n and a string
 * 
 * and return the number of
 * 
 * 0s that are within n steps of 1
 * 
 * 
 * 
 * i: fn(N, 'numStr')
 * 
 * e:
 * 
 * 
 * s
 * cond/s: 
 * 
 * within n steps of 1
 * 
 *    
 * sol:
 * findIndex of 1
 * 
 * count
 * 
 * idx1 + 1, idx1 + 2  has 0 ? count++
 * idx1 - 1, idx1 - 2  has 0 ? count++
 * 
 * 
 * 
 * o: num of 0s 
 * 
 */

function hasZerosWithinNsteps(n, numString) {
  let counter = 0

  for(let i = 0; i < numString.length; i++) {
    if(num == 0) {
      const hasOneLeft = numString[numString[i-n] == 1] || numString[numString[n-1] == 1]
      const hasOneRight = numString[numString[i+n] == 1] || numString[numString[n+1] == 1]

      if(hasOneLeft || hasOneRight) {
        counter++
      }
    }
  }

  return counter
  
}