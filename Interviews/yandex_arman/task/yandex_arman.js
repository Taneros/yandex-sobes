/*  1
   Напишите код, который при клике на любой div
   внутри root будет выводить в консоль его id.
   Можно использовать jQuery
   */
// HTML structure:
// <div id="root" style="background: red;">
//     root
//     <span id="id1" style="background: lightblue;">id1</span>
//     <div id="id2" style="background: green;">
//         id2
//         <div id="id3" style="background: yellow;">id3</div>
//     </div>
// </div>

// TODO: Write code to handle div clicks inside root

// 2  С бекенда приходит массив такого вида:
var arr = [
    { name: 'width', value: 10 },
    { name: 'height', value: 20 },
    { name: 'date', value: 30 },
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

// 3        Что будет в консоли после выполнения фрагмента кода?

var i = 10;
var array = [];

while (i--) {
    array.push(function() {
        return i + i;
    });
}

console.log([
    array[0](), // ???
    array[1](), // ???
])

// TODO: Predict what will be in console and explain why

/** 4
 * Дана строка, состоящая из букв A-Z:
 * "AAAABBBCCXYZDDDDEEEFFFAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBB"
 * Нужно написать функцию RLE, которая на выходе даст строку вида:
 * "A4B3C2XYZD4E3F3A6B28"
 * И сгенерирует любую ошибку, если на вход пришла невалидная строка.
 *
 * Пояснения:
 * 1. Если символ встречается 1 раз, он остается без изменений
 * 2. Если символ повторяется более 1 раза, к нему добавляется количество повторений
 */

// TODO: Implement rle function

/*5*/ 
// Что будет в консоли для следующих примеров? Объясните почему.

var b = {};
var c;

b.b = 1;
c = b;
c.b = 2;

console.log('1)', b.b); // ?
console.log('2)', c.b); // ?

var a = { counter: 1 };
function inc(obj) {
    obj.counter++;
    obj.changed = true;
}

inc(a);
console.log('3)', a);   // ?

var d = 'test';
d.d = 1;
console.log('4)', d.d); // ?

/*6*/
/**
 * Есть функция и объект. Необходимо, чтобы функция в консоли вывела значение 'yandex'.
 * Как добиться желаемого, не изменяя тело функции?
 */
function f() { console.log(this.x); }
var obj = {x: 'yandex'};

// TODO: Call function f to output 'yandex'

/*7*/
// Написать функцию, которая меняет местами ключи и значения объекта

// TODO: Implement changePlace function
// changePlace({a: "b", c: "d"}) should return something like Map or object with swapped keys/values