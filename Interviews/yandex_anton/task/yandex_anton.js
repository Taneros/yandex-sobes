// 1. Посчитать общее число каждого вида браузеров активное в данный момент

var hubs = [{
    host: 'hub01',
    browserName: 'firefox',
    active: 3,
    total: 10
},
    {
        host: 'hub02',
        browserName: 'chrome',
        active: 2,
        total: 5

    },
    {
        host: 'hub03',
        browserName: 'firefox',
        active: 0,
        total: 10
    }
]

// TODO: Calculate the total active and total counts for each browser type

// 2. Написать функцию callLimit, которая ограничивает количество вызовов переданной функции

// TODO: Implement callLimit function
// function callLimit(fn, count, callback) {
//     // Implementation here
// }

// Expected usage:
// function log(title, message) {
//     console.log(title + ': ' + message);
// }

// var logLimited = callLimit(log, 3);
// logLimited('title', 'desc'); // 'title: desc'
// logLimited('title2', 'desc'); // 'title2: desc'
// logLimited('title3', 'desc'); // 'title3: desc'
// logLimited('title4', 'desc'); // Этот не сработает

// logLimited.reset(); // Перезагрузили счётчик
// // Можно еще 3 раза вызвать
// logLimited('title5', 'desc'); // 'title5: desc'

// var logLimited2 = callLimit(log, 2, () => console.log('finish'));
// logLimited2('foo', 'bar'); // 'foo: bar'
// logLimited2('foo2', 'bar'); // 'foo2: bar'
// // 'finish'