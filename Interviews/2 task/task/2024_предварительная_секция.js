//1. Тема "замыкания"
// Релизовать функцию, в которую при вызове передаётся счётчик. По достижению количества вызовов, она возвращает "no", до этого "yes"

// Expected usage:
// const getOne = canGetCount(2);
// getOne() === "yes", getOne() === "yes", getOne() === "no";

/**
 * Нужно написать функцию, которая принимает число N и возвращает функцию,
 * вызов которой первые N раз возвращает 'yes', а потом – 'no'.
 */

// TODO: Implement canGetCount function
// const getOne = canGetCount(2);
// getOne() === 'yes'
// getOne() === 'yes'
// getOne() === 'no'


function canGetCount(count) {
  let counter = 0
  
  return function yesNo(){
    
    if(counter >= count) {
      return "no"
    }
    
    counter++

    return "yes"
  }
}

//2. Тема "промисы"
/**
 * Даны три функции foo, bar и baz, которые аргументом принимают какой-то коллбэк.
 * Надо написать код, который бы синхронно вывел в консоль логе значения, переданные в коллбэках. То есть написать код, который бы вывел в консоли A B C
 */
function foo(callback) {
  setTimeout(() => {
    callback("A");
  }, Math.random() * 100);
}
function bar(callback) {
  setTimeout(() => {
    callback("B");
  }, Math.random() * 100);
}
function baz(callback) {
  setTimeout(() => {
    callback("C");
  }, Math.random() * 100);
}

function promisify(fn) {
  return new Promise((res, rej) => (fn(res)))
}

Promise.allSettled([promisify(foo),promisify(bar),promisify(baz)]).then((arr) => console.log(arr.map(result => result.value).join(' ')))

// Write code to output A B C synchronously

//3
/**
 * Необходимо написать функцию, которая на вход принимает урл,
 * асинхронно ходит по этому урлу GET запросом и возвращает данные (json).
 * Для получении данных использовать fetch.
 * Если во время запроса произошла ошибка, то пробовать запросить ещё 5 раз.
 * Если в итоге информацию получить не удалось, вернуть ошибку "Заданный URL недоступен".
 */

function get(str) {
  return new Promise((res, rej) => {
    let counter = 0;

    function tryFetch() {
      fetch(str)
        .then(async function(resp) {
          if(resp.ok) {
            const data = await resp.json()
            return res(data)
          } else {
            throw new Error('HTTP Error: ' + resp.status);
          }
        })
        .catch(function(err) {
          counter++;
          if(counter > 5) {
            rej("Заданный URL недоступен");
          } else {
            tryFetch();
          }
        });
    }

    tryFetch();
  });
}

//4
/*
   Напишите код, который при клике на любой div
   внутри root будет выводить в консоль его id.
   Можно использовать jQuery
   */
// HTML structure:
/*
<div id="root" style="background: red;">
    root
    <span id="id1" style="background: lightblue;">id1</span>
    <div id="id2" style="background: green;">
        id2
        <div id="id3" style="background: yellow;">id3</div>
    </div>
</div>
*/

const rootDiv = document.getElementById("root")

rootDiv.addEventListener('click', function(event) {
  
  if(event.target.tagName === 'DIV') {

    console.log(event.target.id)
  }

})