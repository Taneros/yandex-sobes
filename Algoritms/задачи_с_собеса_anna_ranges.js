// Дан список интов, повторяющихся элементов в списке нет. Нужно преобразовать это множество в строку, сворачивая соседние по числовому ряду числа в диапазоны.
// Примеры:
// [1,4,5,2,3,9,8,11,0] => "0-5,8-9,11"
// [1,4,3,2] => "1-4"
// [1,4] => "1,4"


function sort(arr) {

    if (arr.length <= 1) return arr;
    const middleIndex = Math.floor(arr.length / 2);
    const left = arr.slice(0, middleIndex);
    const right = arr.slice(middleIndex);
    const sortedLeft = sort(left);
    const sortedRight = sort(right);
    return merge(sortedLeft, sortedRight)
}

function merge(left, right) {
    let res = []
    let leftIdx = 0, rightIdx = 0;
    while (left.length > leftIdx && right.length > rightIdx) {
        let min = null;
        if (left[leftIdx] < right[rightIdx]) {
            min = left[leftIdx];
            leftIdx += 1
        } else {
            min = right[rightIdx];
            rightIdx += 1
        }
        res.push(min)
    }
    return res.concat(left.slice(leftIdx)).concat(right.slice(rightIdx));
}

function makeRange(arr) {
    let result = [];
    const sortedArr = sort(arr)
    for (let i = 0; i < sortedArr.length; i += 1) {
        for (let j = i; j < sortedArr.length; j += 1) {
            if (sortedArr[j + 1] !== sortedArr[j] + 1) {
                if (sortedArr[j] === sortedArr[j + 1]) continue;

                if (i === j) {
                    result.push(`${sortedArr[i]}`);
                } else {
                    result.push(`${sortedArr[i]}->${sortedArr[j]}`);
                }
                i = j + 1;
            }
        }
    }

    return result;
}

// console.log(makeRange([1, 2, 2, -4, -5, 2, 7,  3, 9, 8, 11, 0]))
console.log(makeRange([1, 4, 3, 2]))
// console.log(makeRange([1, 3, 4]))
// console.log(makeRange([]))
