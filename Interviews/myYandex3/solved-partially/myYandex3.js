/*   Задача 1

Нужно написать функцию strjoin, которая склеивает строки через разделитель*/

strjoin('.', 'a', 'b', 'c') // 'a.b.c'
strjoin('-', 'a', 'b', 'c', 'd', 'e', 'f') // 'a-b-c-d-e-f'


function strjoin(splitter, ...args) {
    return args.join(splitter);
}


function strjoin2(splitter) {
    var result = "";

    for (var i = 1; i < arguments.length; i++) {   // slice не прокатит. Arguments - это псевдомассив.
        if (i === arguments.length - 1) {
            result += arguments[i]
        } else {
            result += arguments[i] + arguments[0]
        }

    }
    return result;
}


/*   Задача 2

Необходимо обработать запросы к внешнему API. Для отрисовки раздела помощи
пользователю необходимо получить ряд данных по нему. При этом часть данных
является критичным, а часть дополнительной информацией (обозначено []).
    Формат ответа на усмотрение кандидата.
    Если критичные данные не ответили, функция должна вернуть ошибку  */
// return Promise with {token, userId, order, promo} data

function getAuth() { } // return Promise (critical) with token

function getUser(token) { } // [return Promise with userId]
function getOrder(token, userId) { } // [return Promise]
function getPromo(token) { } // [return Promise]

function getData() {

    return getAuth().then(token => {
        const data = {};
        data["token"] = token;
        return data;
    })
        .catch(error => throw new Error("error"))
        .then(obj => {
            return getUser(obj.token).then(id => {
                obj["id"] = id;
                return obj;
            })
        })
        .then(obj => {
            return getOrder(obj.token, obj.id).then(order => {
                obj["order"] = order;
                return obj;
            })
        })
        .then(obj => {
            return getPromo(obj.token).then(promo => {
                obj["promo"] = promo;
                return obj;
            })
        })
}


/*   Задача 3

Дан массив, в котором могут храниться любые типы данных.
    [1, 'any [complex] string', null, function() {}, [1, 2, [3, '4'], 0], [], { a: 1 }];

flatten([1, 'any [complex] string', null, function() {}, [1, 2, [3, '4'], 0], [], { a: 1 }]);
// возвращает
//      [1, 'any [complex] string', null, function() {}, 1, 2, 3, '4', 0, { a: 1 }]
 */


function flatten(list) {
    // code here
    return list.flat(Infinity);
}

function flatten2(list) {
    // code here
    let result = [];
    function inner(param) {
        param.forEach(el => {
            if (Array.isArray(el)) {
                inner(el);
            } else {
                result.push(el);
            }
        })
    }
    inner(list)
    return result;
}



/*   Задача 4

Дана строка (возможно, пустая), состоящая из букв A-Z:
AAAABBBCCXYZDDDDEEEFFFAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBB
Нужно написать функцию RLE, которая на выходе даст строку вида:
    A4B3C2XYZD4E3F3A6B28

    Пояснения:
Если символ встречается 1 раз, он остается без изменений;
Если символ повторяется более 1 раза, к нему добавляется количество повторений.   */

function RLE(str) {
    let result = "";
    let counter = 1;
    let currentLetter = str[0];
    if (str.length <= 1) {
        return str;
    }

    for (let i = 1; i < str.length; i++) {
        if (str[i] === currentLetter) {
            if (i === str.length - 1 && counter !== 1) {
                result += currentLetter + counter;
            }

            if (i === str.length - 1 && co) {
                result += currentLetter + counter;
            }

            counter++
        } else {
            if (counter === 1) {
                result += currentLetter;
                currentLetter = str[i];
            } else {
                result += currentLetter + counter;
                currentLetter = str[i];
                counter = 1;
            }
        }
    }
    return result;
}