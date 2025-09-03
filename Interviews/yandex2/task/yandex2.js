/* 1 */
// Для чего служит оператор typeof?
// Указать что возвращают typeof ниже

typeof undefined //
typeof 0 //
typeof true //
typeof "foo" //
typeof {} //
typeof [] //
typeof null //
typeof function() {} //
typeof (function() {})() //
typeof Symbol() //
typeof typeof window //

/* 2 */
// Что выведет нижний лог?
// Почему?

function Book() {
    this.name = 'foo';
}

Book.prototype = {
    getName: function() {
        return this.name;
    }
}

var book = new Book();

Book.prototype.getUpperName = function() {
    return this.getName().toUpperCase();
}

console.log(book.getUpperName()); // ???

/* 3 */
// Какой будет результат выполнения строк, отмеченных коментариями?
// Почему?

var a = {
    name: 'a',
    foo: function () {
        console.log(this.name);
    }
};

a.foo(); // ???

var bar = a.foo;
bar(); // ???

var b = {
    name: 'b'
};
b.foo = a.foo;
b.foo(); // ???

var c = {
    name: 'c'
};

bar.call(c, 1, 2); // ???
a.foo.apply(b, [1, 2]); // ???
a.foo.bind(b).call(c); // ???
a.foo.bind(b).bind(c)(); // ???

/* 4 */
// Написать значения логов. Почему они такие?
var n = 1;

function f(n) {
  n = 3;
}
f(n);

console.log(n); // ???

var obj = { a: 1 };

function f1(o) {
  o.a = 5;
}
f1(obj);

console.log(obj); // ???

var obj = { a: 1 };

function f2(o) {
  o = { hello: 1 };
}

f2(obj);

console.log(obj); // ???

/* 5 */
// Подсчитать количество вхождений каждого символа в строке и вернуть результат в приведенном ниже формате.
// Порядок символов в результате должен соответствовать исходной строке.

// Пример:
// orderedCount("abracadabra") // => [['a', 5], ['b', 2], ['r', 2], ['c', 1], ['d', 1]]

// TODO: Implement orderedCount function

/* 6 */
// Есть два сортированных массива с числами.
// Нужно написать функцию, которая возвращает новый массив,
// содержащий элементы, которые встречаются в обоих массивах.

const a = [ 1, 2, 2, 4, 7, 11, 19 ];
const b = [ 2, 7, 19, 28, 31 ];

// TODO: Implement findEqualElements function
// Примеры
// findEqualElements([1, 2, 3], [2]); // => [2]
// findEqualElements([2], [1, 2, 3]); // => [2]
// findEqualElements([1, 2, 2, 3], [2, 2, 2, 2]); // => [2, 2]
// findEqualElements([], [1, 2, 3]) // []

/* 7 */
// Promise в JavaScript. Какую проблему решают?
// Напишите промис

// TODO: Create a simple promise example