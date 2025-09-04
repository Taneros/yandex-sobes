/*     1       */

/**
 * Нужно написать функцию, которая принимает число N и возвращает функцию,
 * вызов которой первые N раз возвращает 'yes', а потом – 'no'.
 */

// TODO: Implement canGetCount function
// const getOne = canGetCount(2);
// getOne() === 'yes'
// getOne() === 'yes'
// getOne() === 'no'

/*     2       */

/**
 * Что будет в консоли?
 */

// var 0 => 3 and loop 1 doesn't run 
// answer only one pass of loop 2 =>
(function () {

  function foo() {
    //loop 2    
    for (i = 0; i < 3; i++) {
      console.log(i);
    }
  }

  // loop 1
  for (i = 0; i < 3; i++) {
    foo();
  }
})()



// TODO: Explain what will be in the console and why

/*     3       */

/**
Написать функцию, принимающую на вход урл, по которому нужно сходить за данными
для отображения и количество попыток.
Если функция не смогла за переданное количество попыток получить данные, то
необходимо вывести ошибку в консоль.
*/

// TODO: Implement getUrl function

/**
 * 
 * i: url, count
 * 
 * succ: return data
 * err: retry
 * 
 * finally: log error
 * 
 * o: data
 */

function get(url, count) {
  return new Promise(function (res, rej) {
    var counter = 0;

    function tryFetch() {
      fetch(url).then(async function (resp) {
        if (resp.ok) {
          var data = await resp.json()
          return res(data)
        } else {
          throw new Error('HTTP Error: ' + resp.status);
        }
      }).catch(function (err) {
        counter++
        if (counter < count) {
          tryFetch()
        } else {
          console.error('Resource not available')
          rej(new Error('Failed after ' + count + ' attempts'))
        }
      })
    }

    tryFetch()
  })
}


/*     4       */

/**
 Написать функцию, принимающую на вход массив промисов и возвращающую все результаты в форме объекта
 return Promise.resolve([{"status": "resolved", "value": 42}, {"status": "rejected", "reason": "nope"}]);
 */

const promises = [
  delay(50).then(() => 42),
  delay(75).then(() => { throw 'nope'; })
];

// TODO: Implement getResult function

function getResult(promiseArr) {

  if (promiseArr.length === 0) {
    return Promise.resolve([])
  }

  return new Promise(function (res, rej) {
    var promisesArr = new Array(promiseArr.length)
    var completeCounter = 0

    for (var i = 0; i < promiseArr.length; i++) {
      (function (index) {
        promiseArr[index].then(function (value) {
          promisesArr[index] = { status: 'resolved', value: value }
        }).catch(function (err) {
          promisesArr[index] = { status: 'rejected', reason: err }
        }).finally(function () {
          completeCounter++
          if (completeCounter === promiseArr.length) {
            res(promisesArr)
          }
        })
      })(i)
    }
  })
}

/*     5    */

/**
 * Дан массив. Необходимо отсортировать нечетные по значению числа по возрастанию,
 * а четные оставить на своих местах
 */

// TODO: Implement oddSort function
// console.log(oddSort([ 2, 3, 7, 4, 6, 1, 5, 8, 9 ])); // [ 2, 1, 3, 4, 6, 5, 7, 8, 9 ]

function oddSort(arr) {
  const oddIndexArr = []

  const copyArr = [...arr]

  const oddsArr = copyArr.map((num, index) => {

    if (num % 2 !== 0) {
      oddIndexArr.push(index)
      return num
    }

    return false
  }).filter(Boolean).sort((a,b) => a - b)

  oddsArr.forEach((num, index) => {
    copyArr[oddIndexArr[index]] = num
  });

  return copyArr
}