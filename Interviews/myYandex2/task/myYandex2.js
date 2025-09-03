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
(function() {
    function foo() {
        for(i = 0; i < 3; i++) {
            console.log(i);
        }
    }

    for(i = 0; i < 3; i++) {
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

/*     5    */

/**
 * Дан массив. Необходимо отсортировать нечетные по значению числа по возрастанию,
 * а четные оставить на своих местах
 */

// TODO: Implement oddSort function
// console.log(oddSort([ 2, 3, 7, 4, 6, 1, 5, 8, 9 ])); // [ 2, 1, 3, 4, 6, 5, 7, 8, 9 ]