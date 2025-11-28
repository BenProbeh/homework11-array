function sortedNumbers(arr) {
    return arr.sort((a, b) => (b - a));
}
const arr = [1, 2, 3, 4, 5, 6];
const sorted = sortedNumbers(arr);
console.log(sorted);


function twoNumbers(arr1, arr2) {
    const result = [];
    for (let i = 0; i < arr1.length; i++) {
        const current = arr1[i];
        let breadInSecond = false;
        for (let p = 0; p < arr2.length; p++) {
            if (arr2[p] === current) {
                breadInSecond = true;
            }
        }
        if (breadInSecond) {
            let pitaInResult = false;
            for (let y = 0; y < result.length; y++) {
                if (result[y] === current) {
                    pitaInResult = true;
                }
            }
            if (!pitaInResult) {
                result.push(current);
            }
        }
    }
    return result;
}
const array1 = [1, 2, 1, 2, 1];
const array2 = [2, 2, 2, 1, 3, 1, 2];
const common = twoNumbers(array1, array2);
console.log(common);


function countAndRemove(arr, value) {
    let count = 0;
    for (let i = arr.length - 1; i >= 0; i--) {
        if (arr[i] === value) {
            count++;
            arr.pop();
        }
    }
    return count;
}
const numbers = [2, 5, 3, 5, 7, 5];
const result = countAndRemove(numbers, 5);

console.log(result);
console.log(numbers);


function isLong(text) {
    if (text.length > 5) {
        return true;
    } else {
        return false;
    }
}
console.log(isLong("hello"));
console.log(isLong("hellooo"));


function checkFirstLast(text) {
    if (text[0] === text[text.length - 1]) {
        return "הראשון והאחרון זהים";
    } else {
        return "הראשון והאחרון לא זהים";
    }
}
console.log(checkFirstLast("hello"));
console.log(checkFirstLast("aa"));
console.log(checkFirstLast("ab"));


function isLastCharUpper(text) {
    const lastChar = text[text.length - 1];
    if (lastChar >= 'A' && lastChar <= 'Z') {
        return "true";
    } else {
        return "false";
    }
}
console.log(isLastCharUpper("heLLO"));
console.log(isLastCharUpper("hello"));
console.log(isLastCharUpper("abC"));   
