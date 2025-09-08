// Удалить смайлики вида “:-)))” и “:-((” из сообщения

function removeSmiles2(str) {
    return str.replace(/:-\)+|:-\(+/, '');
}

function removeSmiles(str) {
    let result = '';
    let part = '';   // Часть строки до ':-( / :-)
    let stopIdx = 0; // Индекс остановки. Служит для того, чтобы обреезать строку в том месте, где заканчиваются смайлики
    let value = null;
    let next = null;
    let gap = 2; // value, next и gap по принципу связного списка помогают определить, где заканчивается смайлик

    // Идём циклом до того места, где начинается смайлик. Обрезаем часть до смайла и кладём в result.
    // Внутри смайла запускаем мини-цикл, который смотрит на продолжающиеся скобки. Gap - это промежуток, чтобы пропускать :- и уже просмотренныее одинаковые скобочки.
    // Если следующий элемент отличается от предыдущего, устанавливаем stopIndex на том месте, где смайлы кончаются и обрезаем строку по этому индексу.

    for (let i = 0; i < str.length; i++) {

        if (str[i] === ':' && str[i + 1] === '-' && (str[i + 2] === ')' || str[i + 2] === '(')) {
            part = str.slice(stopIdx, i)
            value = str[i + gap];
            next = str[i + gap + 1];

            while (value === next) {
                value = next;
                gap += 1;
                next = str[i + gap + 1]
            }
            stopIdx = i + gap;
            str = str.slice(stopIdx)
            i = 0;
        } else {
            result += str[i]
        }
    }
    return result;
}

// console.log(removeSmiles('Я работаю в Гугле :-)))'))
// console.log(removeSmiles('везет :-) а я туда собеседование завалил:-(('))
// console.log(removeSmiles('лол:)'))
// console.log(removeSmiles('Ааааа!!!!! :-))(())'))
// console.log(removeSmiles('Ооо!!!!! :-))( Ну вот:-(('))
// console.log(removeSmiles(':-:-))')) // :-
// console.log(removeSmiles(':-:-))(((')) // :-(((

// ПЕРЕЗАПИСЫВАЕМ СТРОКИ. СЛОЖНОСТЬ ПО ПАМЯТИ О(N)

// вариант 2


function removeSmiles(str) {
    let res = '';
    let gap = 2;

    for (let i = 0; i < str.length; i++) {
        if (str[i] === ':' && str[i + 1] === '-' && str[i + 2] === ')' || str[i + 2] === '(') {
            let curr = i + gap;
            while (str[curr] === str[curr + 1]) {
                curr += 1;
            }
            i = curr;
        } else {
            res += str[i];
        }
    }

    return res;
}

console.log(removeSmiles('Я работаю в Гугле :-)))'))
console.log(removeSmiles('везет :-) а я туда собеседование завалил:-(('))
console.log(removeSmiles('лол:)'))
console.log(removeSmiles('Ааааа!!!!! :-))(())'))
console.log(removeSmiles('Ооо!!!!! :-))( Ну вот:-(('))
console.log(removeSmiles(':-:-))')) // :-
console.log(removeSmiles(':-:-))(((')) // :-(((
