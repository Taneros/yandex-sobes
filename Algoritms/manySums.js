// Дан массив целых чисел, нужно найти непустой подотрезок (непрерывную подпоследовательность) с заданной суммой X, либо сказать, что это невозможно.
// Для найденного отрезка (если он существует) следует выдать на выход индексы его концов.

function manySums(arr, sum) {
    let res = [];
    let count = 0;
    let l = 0, r = 0;

    // Если полученная сумма <= данной --- если точно равна, возвращаем ответ, если нет, прибавляем и переводим правый указатель
    // Если перебор, то обнуляем массив с результатами и накапливающую переменную. Сдвигаем левый указатель на 1, правый возвращаем на место левого

    while (l < arr.length) {
        if (count + arr[r] <= sum && r < arr.length) {
            res.push(arr[r]);
            count += arr[r]
            if (count === sum) return res;
            r++;
        } else {
            res = [];
            count = 0;
            l+= 1;
            r = l;
        }
    }

    return 'Слагаемые найти невозможно';
}
//
console.log(manySums([4, 11, 3, 1], 8)) // 'false'
console.log(manySums([4, 12, 3, 1, 4], 8)) // [3, 1, 4]
console.log(manySums([-1, -1, 1], 0))

const subarraySum = function (nums, k) {
    let currSum = 0;
    let count = 0;
    let l = 0, r = 0;

    while (r < nums.length) {
        if (nums[r] === k) {
            count++
            l++;
            r++;
        }
        currSum += nums[r];
        if (currSum === k) {
            count++
            currSum = 0;
            l += 1;
            r = l;
        } else {
            r++;
        }

    }
    return count;
}

console.log(subarraySum([1, 1, 1], 2))   // 2
console.log(subarraySum([1, -1, 0], 0))  // 2
console.log(subarraySum([-1, -1, 1], 0)) // 1 ------ НЕ РЕШЁН!!!
