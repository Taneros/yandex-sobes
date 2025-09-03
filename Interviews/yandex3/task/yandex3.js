// Логи в каком порядке выведутся и почему?

console.log('script start');

setTimeout(function() {
  console.log('setTimeout');
}, 0);

Promise.resolve().then(function() {
  console.log('promise1');
}).then(function() {
  console.log('promise2');
});

console.log('script end');

// TODO: Predict the order of logs and explain why

// ------------------------

/**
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

// --------------------------

/**
* Дан массив. Необходимо отсортировать нечетные по значению числа по возрастанию,
* а четные оставить на своих местах
*/

// TODO: Implement oddSort function
// console.log(oddSort([ 2, 3, 7, 4, 6, 1, 5, 8, 9 ])); // [ 2, 1, 3, 4, 6, 5, 7, 8, 9 ]

/*
Есть объект с методами геттером и сеттером value. 
Но свойство _value можно поменять напрямую, что плохо. Как это исправить?

const object = {
    _value: null,
    getValue: function() {
        return this._value;            
    },
    setValue: function(val) {
        _value = val;
    },
  },
};

object.setValue(42);
object._value = 73; // изменили напрямую приватное свойство
object.getValue(); // 73
*/

// TODO: Fix the object to protect _value from direct access

// ------------------------

/*
Дан массив строк, нужно сгруппировать в нем анаграммы.
Важно, что это нужно сделать максимально эффективно по памяти и времени.
Слово X является анаграммой слова Y, если оно может быть 
получено из другого перестановкой букв.
*/

// TODO: Implement groupAnagrams function
// groupAnagrams(['сон', 'нос', 'сорт', 'трос', 'торт', 'рост']);
// возвращает
/*
[
  ['сон', 'нос'],
  ['сорт', 'трос', 'рост'],
  ['торт']
]
*/