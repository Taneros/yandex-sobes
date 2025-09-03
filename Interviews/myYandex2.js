/*     1       */

/**
 * Нужно написать функцию, которая принимает число N и возвращает функцию,
 * вызов которой первые N раз возвращает 'yes', а потом – 'no'.
 */
function canGetCount(n) {
    let count = 0;
    return () => {
        if (count < n) {
            count++
            return "yes"
        } else {
            return "no"
        }
    }
}

const getOne = canGetCount(2);

getOne()  === 'yes'
getOne()  === 'yes'
getOne()  === 'no'


const getOne1 = canGetCount(3);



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

/**
 * ОТВЕТ:
 * 012
 * Значение i в обоих циклах всплывает в глобальную область видимости. Сначала 3 раза срабатывает вызов foo
 * и, соответственно, верхний цикл. К тому моменту, как цикл отработал значение i = 2. Когда из-за нижнего
 * цикла оно переключается на 3, цикл завершается, а вместе с ним и функция.
 */



/*     3       */

/**
Написать функцию, принимающую на вход урл, по которому нужно сходить за данными
для отображения и количество попыток.
Если функция не смогла за переданное количество попыток получить данные, то
необходимо вывести ошибку в консоль.
*/

function getUrl(url, counter) {
    if (counter < 1) {
        throw new Error("counter not valid");
    }

    return fetch(url)
        .then(res => {
        return res.json()
    })
        .catch(err => {
                if (counter<=1) {
                    throw error
                } else {
                    getUrl(url, counter-1)
                }

            }
        )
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


/**     РЕШЕНИЕ:      */
function getResult(promises) {
    const newPromises = promises.map(prom => {
        return prom
            .then(res => ({"status": "resolved", "value": res}))
            .catch(e => ({"status": "rejected", "reason": e}))
    })
    return Promise.all(newPromises)
}

/** "Соль" задачи в том, что метод Promise.all вернёт результат только, если все промисы зарезолвятся. Чтобы класть
 * также и зареджеченные промисы, необходимо в блоке catch возвращать валидное значение. **/




/*     5    */

/**
 * Дан массив. Необходимо отсортировать нечетные по значению числа по возрастанию,
 * а четные оставить на своих местах
 */
function oddSort(array) {
    const odds = [];
    for (let i=0; i< array.length; i++) {
        if (array[i] % 2 === 1){
            odds.push(array[i]);
        }
    }
    odds.sort((a, b) => a - b)

    for (let i=0; i< array.length; i++) {
        if (array[i] % 2 === 1){
            array[i] = odds.shift()
        }
    }
}

console.log(oddSort([ 2, 3, 7, 4, 6, 1, 5, 8, 9 ])); // [ 2, 1, 3, 4, 6, 5, 7, 8, 9 ]
