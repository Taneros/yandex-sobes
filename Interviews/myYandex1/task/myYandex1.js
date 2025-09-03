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

// TODO: Implement objFromArr function

//---------------------------------------------------


/*     2       */

/**
 * Есть функция и объект. Необходимо, чтобы функция в консоли вывела значение 'yandex'.
 * Как добиться желаемого, не изменяя тело функции?
 */
function f(a, b) { console.log(this.x); }
var obj = {x: 'yandex'};

// TODO: Call function f to output 'yandex'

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

// TODO: написать функцию, которая будет возвращать промис спустя определённое время

// TODO: написать просто какой-нибудь промис

// В чем разница между этими двумя вариантами?
// 1
// promise.then(a).then(b);
// 2
// promise.then(a);
// promise.then(b);

// Какие логи выведутся?
new Promise(resolve => {
    console.log('0')
    resolve(1)
    console.log('1')
    resolve(2)
    console.log('2')
})
    .then(console.log);

//---------------------------------------------------


/*     4       */

/* Написать функцию, которая может запоминать результат своего выполнения и отдавать его в течение заданного времени. */
/*НАПРИМЕР:*/
function getData() {
    return new Promise(resolve => {
        setTimeout(() => resolve(42), 1000)
    })
}

// TODO: Implement memoize function
// let memoized = memoize(getData, 1000);
// memoized().then(data1 => console.log(data1)) // получаем долго
// .then(memoized).then(data2 => console.log(data2)) // получаем быстро, из кеша
// .then(memoized).then(data3 => console.log(data3)); // получаем быстро, из кеша