// моё первое неоптимальное решение

// function findSubstring(text, str) {
//     let guess = ''
//     for (let i = 0; i < text.length; i++) {
//         if (str.indexOf(text[i]) >= 0) {
//             guess += text[i];
//             if (guess.length === str.length) return guess;
//             if (str.indexOf(text[i + 1]) > 0) {
//                 guess += text[i + 1]
//                 if (guess.length === str.length) return guess;
//                 i += 1;
//
//             } else {
//                 guess = ''
//             }
//         }
//     }
//     return '';
// }

// Решение 2

// Создаём Map из анаграмм.
// Если текущий символ текста совпадает с анаграммой, r++, из анаграммы убираем
// Если не совпадаеет и l < r, то, начиная с l заполняем map обратно

function findSubstring(text, str) {
    const map = new Map();

    function addTtoAnagram(val) {
        if (!map.has(val)) {
            map.set(val, 1)
        } else {
            const curr = map.get(val);
            map.set(val, curr + 1);
        }
    }

    for (let i = 0; i < str.length; i++) {
        addTtoAnagram(str[i]);
    }


    let i = 0, j = 0;
    while (j < text.length) {
        if (!map.get(text[j])) {
            if (i < j) {
                while (i < j) {
                    addTtoAnagram(text[i])
                    i++
                }
            } else {
                j++
            }
        } else {
            const curr = map.get(text[j]);
            if (curr - 1 === 0) {
                map.delete(text[j])
            } else {
                map.set(text[j], curr - 1);
            }
            j++
            if (map.size === 0) return text.slice(i, j)
        }
    }

    return -1;
}




console.log(findSubstring('', 'a')) // -1
console.log(findSubstring('a', 'a')) // 'a'
console.log(findSubstring('ab', 'ab')) // 'ab'
console.log(findSubstring('ba', 'ba')) // 'ba'
console.log(findSubstring('abba', 'bab')) // 'abb'
console.log(findSubstring('abba', 'aba')) // -1

console.log(findSubstring('PUPUTIN', 'PUTIN'))
console.log(findSubstring('PUTINVOR', 'POR')) // -1
