/*     1       */

// С бекенда приходит массив такого вида:
var arr = [
  { name: 'width', value: 10 },
  { name: 'height', value: 20 },
  // ...
];

// Нужно получить объект такого вида:
/*
{
  width: 10,
  height: 20,
  ...
}
*/

const objFromArr = arr.reduce((acc, val) => {

  const { name, value } = val

  acc[name] = value

  return acc

}, {})

// TODO: Implement objFromArr function

//---------------------------------------------------


/*     2       */

/**
 * Есть функция и объект. Необходимо, чтобы функция в консоли вывела значение 'yandex'.
 * Как добиться желаемого, не изменяя тело функции?
 */
function f(a, b) { console.log(this.x); }
var obj = { x: 'yandex' };

// TODO: Call function f to output 'yandex'


console.log(f.call(obj));

//---------------------------------------------------


/*     3       */

// Что выведет Promise.resolve(1) chain? Объясните каждый шаг.
Promise.resolve(1)
  .then(function (x) { return x + 1; })
  .then(function (x) { throw new Error('My Error'); })
  .catch(function () { return 1; })
  .then(function (x) { return x + 1; })
  .then(function (x) { console.log(x); })
  .catch(console.error)

// 2

// TODO: написать функцию, которая будет возвращать промис спустя определённое время

function returnPromiseWithTimer() {
  return new Promise((res, rej) => {
    setTimeout(() => res('done'), 1000)
  })
}



// Какие логи выведутся?
new Promise(resolve => {
  console.log('0')
  resolve(1)
  console.log('1')
  resolve(2)
  console.log('2')
})
  .then(console.log);

// 0 1 2 1

//---------------------------------------------------


/*     4       */

/* Написать функцию, которая может запоминать результат своего выполнения и отдавать его в течение заданного времени. */
/*НАПРИМЕР:*/

// function getData() {
//     return new Promise(resolve => {
//         setTimeout(() => resolve(42), 1000)
//     })
// }

// TODO: Implement memoize function
// let memoized = memoize(getData, 1000);
// memoized().then(data1 => console.log(data1)) // получаем долго
// .then(memoized).then(data2 => console.log(data2)) // получаем быстро, из кеша
// .then(memoized).then(data3 => console.log(data3)); // получаем быстро, из кеша

// Solution:
/**
 * 
 * i: 
 * 
 * 
 * o: 
 * getData()
 * 
 * if t < 1000
 * retrun memoized
 * 
 * if t> 1000 
 * return new
 * 
 * 
 */

function memoFn(fn, cacheDuration) {
  var result;
  var expired = true

  return function () {
    if (!expired) {
      return Promise.resolve(result)
    } else {
      expired = false;
      
      setTimeout(() => {
        expired = true;
      }, cacheDuration)

      return fn().then((resp) => {
        result = resp; 
        return resp;   
      })
    }
  }
}



