// Написать функцию, которая находит два наибольших числа в массиве.
const arr = [1, -3, -1, 0, 6, 4, 2];

// Решение:

const twoMax = (arr) => {
  let max1 = -Infinity; //инфинити нужен для корректного сравнения с отрицательными числами.
  let max2 = -Infinity;
  for (let i = 0; i < arr.length; i += 1) {
    if (arr[i] > max1) {
      max2 = max1;
      max1 = arr[i];
    } else if (arr[i] > max2) {
      max2 = arr[i];
    }
  }
  return [max1, max2];
}

console.log(twoMax(arr));



// Написать функцию, которая принимает объект и путь. Результат вывода должен быть значением последнего указанного в пути ключа.

const obj = {
  a: {
    b: {
      c: 'privet'
    }
  }
}
const path = 'a.b.c';

// Решение:
const newTask = (obj, path) => {
  const arr = path.split('.');
  let result = obj;
  for (let i = 0; i < arr.length; i += 1) {
    if (result[arr[i]] === undefined) { //на случай, если у ключа не будет никакого значения.
      return undefined;
    }
    result = result[arr[i]];
  }
  return result;
}

console.log(newTask(obj, path));
