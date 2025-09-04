// Написать функцию, которая находит два наибольших числа в массиве.
const arr = [1, -3, -1, 0, 6, 4, 2];

function getTwoMax(arr) {
  var iteration = 2;

  do {
    for (var i = 0; i < arr.length - 1; i++) {

      if (arr[i] > arr[i + 1]) {
        [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]
      }
    }

    iteration--

  } while (iteration > 0)

  return [arr[arr.length - 1], arr[arr.length - 2]]


}


function getTwoMax(arr) {
  var max1 = -Infinity, max2 = -Infinity, i = 0;

  for (; i < arr.length; i++) {
    if (arr[i] > max1) {
      max2 = max1
      max1 = arr[i]
    } else if (arr[i] > max2) {
      max2 = arr[i]
    };
  }
  return [max1, max2];
}



// TODO: Implement function that returns [max1, max2]

// Написать функцию, которая принимает объект и путь. Результат вывода должен быть значением последнего указанного в пути ключа.

/**
 * 
 * i: string a.b.c
 * 
 * 
 * e: path empty 
 * mid property doesn't exist
 * non-obj value in the middle?
 * 
 * o: value
 */

const obj = {
  a: {
    b: {
      c: 'privet'
    }
  }
}
const path = 'a.b.c';

// TODO: Implement function that returns the value at the given path
// Expected result: 'privet'

// function getByPath(str, obj) {
//   if(str.length === 0) {
//     return
//   }

//   const strArr = str.split('.')

//   strArr.forEach((key, index) => {
//     const innerObjOrValue = obj[key]

//     if(typeof innerObjOrValue === 'object' && typeof innerObjOrValue !== null) {
//       getByPath(strArr.slice(index + 1).join('.'), innerObjOrValue)
//     } else {
//       return innerObjOrValue
//     }
//   });
  
// }

function getByPath(str, obj) {
  const strArr = str.split('.')

  for(var i = 0; i < strArr.length; i++){
    if(typeof obj[strArr[i]] === 'object' && typeof obj[strArr[i]] !== null) {
      obj = obj[strArr[i]];
      continue
    } else {
      return obj[strArr[i]]
    }
  }
  return undefined
}