// 1. Дан массив из нулей и единиц. Нужно определить, какой максимальный
// по длине подинтервал единиц можно получить, удалив ровно один элемент массива.

// Непрерывная последовательность может получиться двумя способами: если несколько единиц в строке не прерывались нулями или когда убрали один ноль.
// В случае, если в строке только единицы, придётся удалить одну единицу.

/*
                                               Текущий эл. = 0?

                             да                                             нет
                      hasSplits = true                             Обновляем финальный результат

                   Следующий элемент = 1?

          да                                 нет
 Обновляем финальный результат       Обнуляем предыдущий и пред-
 Проверяем, сколько в сумме дают     предыдущиий отрезки.
 два предыдущих отрезка единиц.      Обновляем финальный результат.

На последней итерации возвращаем наибольшее число (либо maxWithNoInterruption, либо res
 */

const findSubsequentOnes = (arr) => {
    if (!arr.length) return 0;

    let maxWithNoInterruption = 0;
    let res = 0;
    let sumBeforeSplit = 0;
    let sumAfterSplit = 0;
    let hasSplits = false;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 0) {
            hasSplits = true;

            if (arr[i + 1] === 1) {
                res = Math.max(res, Math.max(maxWithNoInterruption, sumAfterSplit + sumBeforeSplit))
                sumBeforeSplit = sumAfterSplit;
                sumAfterSplit = 0;
            } else {
                res = Math.max(maxWithNoInterruption, sumAfterSplit + sumBeforeSplit)
                sumBeforeSplit = 0;
                sumAfterSplit = 0;
            }

            if (i === arr.length - 1) return Math.max(sumAfterSplit + sumBeforeSplit, maxWithNoInterruption)

        } else {
            sumAfterSplit += 1;
            maxWithNoInterruption = Math.max(maxWithNoInterruption, sumAfterSplit)
            res = Math.max(res, Math.max(maxWithNoInterruption, sumAfterSplit + sumBeforeSplit))
            if (i === arr.length - 1) {
                return  hasSplits ? res : maxWithNoInterruption - 1;
            }

        }


    }


    return res;
}

console.log(findSubsequentOnes([])) //       0
console.log(findSubsequentOnes([0])) //      0
console.log(findSubsequentOnes([1])) //      0
console.log(findSubsequentOnes([1, 1])) //   1
console.log(findSubsequentOnes([0, 1])) //   1
console.log(findSubsequentOnes([0, 1, 0]))  // 1
console.log(findSubsequentOnes([1, 0, 0, 1])) // 1
console.log(findSubsequentOnes([1, 0, 1]))    // 2
console.log(findSubsequentOnes([1, 1, 0, 1, 0, 0, 1]))    // 3
console.log(findSubsequentOnes([1, 1, 0, 1, 0, 1, 1]))    // 3
console.log(findSubsequentOnes([1, 1, 0, 1, 1, 1, 0, 1])) // 5
console.log(findSubsequentOnes([1, 0, 1, 0, 1, 0, 1, 1])) // 3
console.log(findSubsequentOnes([1, 0, 0, 1, 0, 1]))     // 2
console.log(findSubsequentOnes([1, 1, 1, 1, 1, 0, 0, 1, 0, 1]))    // 5
