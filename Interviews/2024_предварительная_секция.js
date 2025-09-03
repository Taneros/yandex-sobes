//1. Тема "замыкания"
// Релизовать функцию, в которую при вызове передаётся счётчик. По достижению количества вызовов, она возвращает "no", до этого "yes"
function canGetCount(n) {
  let count = 0;

  return function () {
    if (count < n) {
      count++;
      return "yes";
    } else {
      return "no";
    }
  };
}

const getOne = canGetCount(2);

getOne() === "yes", getOne() === "yes", getOne() === "no";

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

const promise1 = new Promise((res, rej) => {
  foo((data) => {
    res(data);
  });
});
const promise2 = new Promise((res, rej) => {
  bar((data) => {
    res(data);
  });
});
const promise3 = new Promise((res, rej) => {
  baz((data) => {
    res(data);
  });
});

Promise.all([promise1, promise2, promise3]).then((promises) =>
  promises.map((promise) => console.log(promise))
);

//3
/**
 * Необходимо написать функцию, которая на вход принимает урл,
 * асинхронно ходит по этому урлу GET запросом и возвращает данные (json).
 * Для получении данных использовать fetch.
 * Если во время запроса произошла ошибка, то пробовать запросить ещё 5 раз.
 * Если в итоге информацию получить не удалось, вернуть ошибку "Заданный URL недоступен".
 */
async function get(url) {
  let attempts = 6;

  while (attempts > 0) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return response.json();
      } else {
        throw new Error("Network error");
      }
    } catch (e) {
      attempts--;
      if (attempts === 0) {
        throw new Error("Заданный URL недоступен");
      }
    }
  }
}

//4
/*
   Напишите код, который при клике на любой div
   внутри root будет выводить в консоль его id.
   Можно использовать jQuery
   */
<div id="root" style="background: red;">
    root
    <span id="id1" style="background: lightblue;">id1</span>
    <div id="id2" style="background: green;">
        id2
        <div id="id3" style="background: yellow;">id3</div>
    </div>
</div>

const root = document.getElementById("root");
root.addEventListener("click", (event) => {
  if (event.target.tagName === "DIV") {
    console.log(event.target.id);
  }
});
