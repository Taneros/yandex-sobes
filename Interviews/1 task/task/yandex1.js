/* 1 */
// Что выведет код на 4-8 строках? Как это исправить?

for(var i = 0; i < 10; i++) {
    setTimeout(function() {
        console.log(i);
    }, 10);
}

// TODO: Explain what will be output and how to fix it

/* 2 */
// Что выводят консоль логи? Что происходит на каждой строчке?

Promise.resolve(1)
  .then(x => x + 1)
  .then(x => { throw x })
  .then(x => console.log(x))
  .catch(err => console.log(err))
  .then(x => Promise.resolve(1))
  .catch(err => console.log(err))
  .then(x => console.log(x))

// TODO: Explain what will be logged and what happens on each line

/* 3 */
// Напишите функцию, которая принимает разделитель и строчки, а возвращает строку из строчек, разделенных
// переданным разделителем

// TODO: Implement strjoin function
// strjoin('.', 'a', 'b', 'c') //'a.b.c'
// strjoin('-', 'a', 'b', 'c', 'd', 'e', 'f') //'a-b-c-d-e-f'

/* 4 */

/**
 * Необходимо написать функцию, которая на вход принимает урл, 
 * асинхронно ходит по этому урлу GET запросом и возвращает данные (json).
 * Для получении данных использовать fetch.
 * Если во время запроса произошла ошибка, то пробовать запросить ещё 5 раз.
 * Если в итоге информацию получить не удалось, вернуть ошибку "Заданный URL недоступен".
 */

// TODO: Implement get function