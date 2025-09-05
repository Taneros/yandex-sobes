/*   Задача 1

Нужно написать функцию strjoin, которая склеивает строки через разделитель*/

// TODO: Implement strjoin function
// strjoin('.', 'a', 'b', 'c') // 'a.b.c'
// strjoin('-', 'a', 'b', 'c', 'd', 'e', 'f') // 'a-b-c-d-e-f'

function strjoin(...params) {
    const separator = params.splice(0, 1)

    return params.join(separator)
}

/*   Задача 2

Необходимо обработать запросы к внешнему API. Для отрисовки раздела помощи
пользователю необходимо получить ряд данных по нему. При этом часть данных
является критичным, а часть дополнительной информацией (обозначено []).
    Формат ответа на усмотрение кандидата.
    Если критичные данные не ответили, функция должна вернуть ошибку  */
// return Promise with {token, userId, order, promo} data

function getAuth() {
    return new Promise((res, rej) => {
        const randomNumber = Math.random()

        if (randomNumber > 0.5) {
            rej('Resourse unavailbale')
        }

        res('token')
    })
} // return Promise (critical) with token

function getUser(token) {
    return Promise.resolve({ userId: 'user-id' })
} // [return Promise with userId]

function getOrder(token, userId) {
    userId
    return Promise.resolve({ order: 'order-data' })
} // [return Promise]
function getPromo(token) {
    token
    return Promise.resolve({ promo: 'promo-data' })
} // [return Promise]

// TODO: Implement getData function

function getUserData() {
    return new Promise(async (res, rej) => {
        let token;
        let userId;
        let order;
        let promo;

        // Critical operation - must succeed
        try {
            token = await getAuth();
        } catch (error) {
            return rej(error); // Fail fast if critical data fails
        }

        // Optional operations - each handled independently
        try {
            userId = await getUser(token);
        } catch (error) {
            console.log('getUser failed:', error);
            userId = undefined; // Explicit undefined for failed optional data
        }

        try {
            order = await getOrder(token, userId);
        } catch (error) {
            console.log('getOrder failed:', error);
            order = undefined;
        }

        try {
            promo = await getPromo(token);
        } catch (error) {
            console.log('getPromo failed:', error);
            promo = undefined;
        }

        res({ token, userId, order, promo });
    });
}



/*   Задача 3

Дан массив, в котором могут храниться любые типы данных.
    [1, 'any [complex] string', null, function() {}, [1, 2, [3, '4'], 0], [], { a: 1 }];

flatten([1, 'any [complex] string', null, function() {}, [1, 2, [3, '4'], 0], [], { a: 1 }]);

возвращает [1, 'any [complex] string', null, function() {}, 1, 2, 3, '4', 0, { a: 1 }]
 */

// TODO: Implement flatten function

/**
 * 
 * 
 * iterate
 * 
 * find Array.isArray
 * 
 *  ? 
 * 
 * yes :
 *   run flatten helper
 * 
 * no 
 * 
 *  push to arr
 * 
 */

function flattenData(arr) {
    const resArr = []

    const makeFlatArr = (arr) => {
        const flattenedArr = []

        for (const item of arr) {
            if (Array.isArray(item)) {
                flattenedArr.push(...makeFlatArr(item))
            } else {
                flattenedArr.push(item)
            }

        }
        return flattenedArr
    }

    arr.forEach(element => {

        if (!Array.isArray(element)) {
            resArr.push(element)
        } else {
            resArr.push(...makeFlatArr(element))
        }

    });

    return resArr

}


/*   Задача 4

Дана строка (возможно, пустая), состоящая из букв A-Z:
AAAABBBCCXYZDDDDEEEFFFAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBB
Нужно написать функцию RLE, которая на выходе даст строку вида:
    A4B3C2XYZD4E3F3A6B28

    Пояснения:
Если символ встречается 1 раз, он остается без изменений;
Если символ повторяется более 1 раза, к нему добавляется количество повторений.   */

// TODO: Implement RLE function

/**
 * 
 * i: str
 * 
 * 
 * e: empty str
 * 
 * o: str num
 * 
 * 
 * current symbol
 * 
 * current symbol counter 
 * 
 * 
 *  
 * 
 * reduce?
 * 
 * {}
 * 
 * acc[symbol] ? acc[symbol]++ : acc[symbol] = 1
 * 
 * 
 * 
 */

// AAAB

function RLE(str) {
    let prevSymbol = '';
    let currentSymbolCounter = 0;
    let result = '';

    for (let i = 0; i < str.length; i++) {
        if (prevSymbol === str[i]) {
            currentSymbolCounter++;
            if (i + 1 === str.length) {
                result = result + prevSymbol + (currentSymbolCounter > 1 ? currentSymbolCounter : '');
            }
        } else if (!prevSymbol && currentSymbolCounter === 0) {
            prevSymbol = str[i];
            currentSymbolCounter = 1;
        } else {
            result = result + prevSymbol + (currentSymbolCounter > 1 ? currentSymbolCounter : '');
            prevSymbol = str[i];
            currentSymbolCounter = 1;
        }
    }

    return result;
}