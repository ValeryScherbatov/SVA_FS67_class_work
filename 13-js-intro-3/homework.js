const printArray = arr => {
    // TODO Task 1
    let temp = '';
    for (let i = 0; i < arr.length; i++) {
        temp += arr[i];
        if (i < arr.length - 1) {
            temp += ', ';
        }
    }
    console.log(temp);
};

function reverseArray(array) {
    // TODO Task 2
    const copy = [...array];
    for (let i = 0; i < copy.length / 2; i++) {
        let right = copy.length - 1 - i;
        let temp = copy[i];
        copy[i] = copy[right];
        copy[right] = temp;
    }
    return copy;
}

const search = (arr, value) => {
    // TODO Task 3. Return index of value, or -1 if not found
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return i;
        }
    }
    return -1;
};

const primes = [2, 3, 5, 7, 11, 13, 17, 19];
console.log("primes array");
printArray(primes);
console.log("=================");

const reverseArr = reverseArray(primes);
console.log("reverse primes array");
printArray(reverseArr);
console.log("=================");

console.log("Search Results for existed value in origin primes");
console.log('index', search(primes, 13));

console.log("Search Results for existed value in reverse primes");
console.log('index', search(reverseArr, 13));

console.log("Search Results for not existed value");
const index = search(primes, 10);
console.log('index', index);