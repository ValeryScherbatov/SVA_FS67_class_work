const printArray = arr => {
    // TODO Task 1
    let temp = '';
    for (let i = 0; i < arr.length; i++){
        temp += arr[i];
        if(i < arr.length - 1){
            temp += ', ';
        }
    }
    console.log(temp);
}

// const reverseArray = arr => {
//     // TODO Task 2
//     const inverseArr = [];
//      j = 0;
//     for (let i = arr.length - 1; i >= 0; i--) {
//         inverseArr[j] = arr[i];
//         j++;
//     }
//     return inverseArr;
// }

function reverseArray(array) {
    for (let i = 0; i < array.length / 2; i++) {
        let right = array.length - 1 - i;
        let temp = array[i];
        array[i] = array[right];
        array[right] = temp;
    }
    return array;
}

const search = (arr, value) => {
    // TODO Task 3. Return index of value, or -1 if not found
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === value) {
            return i;
        }
    }
    return -1;
}

const primes = [2, 3, 5, 7, 11, 13, 17, 19];
console.log("primes array");
printArray(primes); // 2, 3, 5, 7, 11, 13, 17, 19
console.log("=================");
console.log("reverse primes array");
const reverseArr = reverseArray(primes);
printArray(reverseArr); // 19, 17, 13, 11, 7, 5, 3, 2
console.log("=================");
console.log("Search Results for existed value in origin primes");
console.log('index',search(primes, 13)); // 5
console.log("Search Results for existed value in reverse primes");
console.log('index',search(reverseArr, 13)); //2
console.log("Search Results for not existed value");
index = search(primes, 10);
console.log('index',index); // -1
