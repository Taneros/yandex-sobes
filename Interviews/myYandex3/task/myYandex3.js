/*   Задача 1

Нужно написать функцию strjoin, которая склеивает строки через разделитель*/

// TODO: Implement strjoin function
// strjoin('.', 'a', 'b', 'c') // 'a.b.c'
// strjoin('-', 'a', 'b', 'c', 'd', 'e', 'f') // 'a-b-c-d-e-f'

/*   Задача 2

Необходимо обработать запросы к внешнему API. Для отрисовки раздела помощи
пользователю необходимо получить ряд данных по нему. При этом часть данных
является критичным, а часть дополнительной информацией (обозначено []).
    Формат ответа на усмотрение кандидата.
    Если критичные данные не ответили, функция должна вернуть ошибку  */
// return Promise with {token, userId, order, promo} data

function getAuth() {} // return Promise (critical) with token

function getUser(token) {} // [return Promise with userId]
function getOrder(token, userId) {} // [return Promise]
function getPromo(token) {} // [return Promise]

// TODO: Implement getData function

/*   Задача 3

Дан массив, в котором могут храниться любые типы данных.
    [1, 'any [complex] string', null, function() {}, [1, 2, [3, '4'], 0], [], { a: 1 }];

flatten([1, 'any [complex] string', null, function() {}, [1, 2, [3, '4'], 0], [], { a: 1 }]);
// возвращает
//      [1, 'any [complex] string', null, function() {}, 1, 2, 3, '4', 0, { a: 1 }]
 */

// TODO: Implement flatten function

/*   Задача 4

Дана строка (возможно, пустая), состоящая из букв A-Z:
AAAABBBCCXYZDDDDEEEFFFAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBB
Нужно написать функцию RLE, которая на выходе даст строку вида:
    A4B3C2XYZD4E3F3A6B28

    Пояснения:
Если символ встречается 1 раз, он остается без изменений;
Если символ повторяется более 1 раза, к нему добавляется количество повторений.   */

// TODO: Implement RLE function