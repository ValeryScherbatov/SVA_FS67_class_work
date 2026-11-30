const arr = [9, 2, 4, 1, 5, 2, 9, 1, 2, 0];
printArray(arr);
bubbleSort(arr);
printArray(arr); // 0, 1, 1, 2, 2, 2, 4, 5, 9, 9



function bubbleSort(arr) {
    // TODO bubble sort of array arr
    let max_val = NaN;

    for (let i = 0; i < arr.length - 1; i++) {
        for (let j = 0; j < arr.length - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                max_val = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = max_val;
            } else {
                console.log("Already in order, keep as-is");
            }
        }
    }
    return arr;
}
        


function printArray(arr) {
    console.log('==========');
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
    console.log('==========');
}