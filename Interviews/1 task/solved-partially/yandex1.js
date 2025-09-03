/* 1 */
// Что выведет код на 4-8 строках? Как это исправить?

for(var i = 0; i < 10; i++) {
    setTimeout(function() {
        console.log(i);
    }, 10);
}

for(let i = 0; i < 10; i++) {
    setTimeout(function () {
        console.log(i);
    }, 10);
}

for (var i = 0; i < 10; i++) {
    ((j) => setTimeout(function() {
        console.log(j);
    }, 10))(i);
}


/* 2 */
// Что выводят консоль логи? Что происходит на каждой строчке? //СПРОСИТЬ У СОНИ

Promise.resolve(1)                 // 1
  .then(x => x + 1)                // 2
  .then(x => { throw x })
  .then(x => console.log(x))
  .catch(err => console.log(err))   // 2
  .then(x => Promise.resolve(1))    
  .catch(err => console.log(err))   
  .then(x => console.log(x))        // 1


/* 3 */
// Напишите функцию, которая принимает разделитель и строчки, а возвращает строку из строчек, разделенных
// переданным разделителем

strjoin('.', 'a', 'b', 'c') //'a.b.c'
strjoin('-', 'a', 'b', 'c', 'd', 'e', 'f') //'a-b-c-d-e-f'


function strjoin(splitter, ...args) {
    return args.join(splitter);
}

/* 4 */

/**
 * Необходимо написать функцию, которая на вход принимает урл, 
 * асинхронно ходит по этому урлу GET запросом и возвращает данные (json).
 * Для получении данных использовать fetch.
 * Если во время запроса произошла ошибка, то пробовать запросить ещё 5 раз.
 * Если в итоге информацию получить не удалось, вернуть ошибку "Заданный URL недоступен".
 */

    function get(url) {

    return new Promise((res, rej) => {
        let counter = 0;
    
        function sendReq() {
            if (counter > 5) {
                return rej("Заданный URL недоступен");
            }

            fetch(url)
                .then(ftch => ftch.json())
                .then(json => res(json))
                .catch((err) => {
                    counter++;
                    sendReq();
                })
        }
        
        sendReq();
    });
}

get("https://yandex.ru")
 .then(res => console.log(res))
 .catch(err => console.error(err))
