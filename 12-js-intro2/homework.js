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
                console.log("Already sorted min to max, keep as-is");
            }
        }
    }
    return arr;
}

function sortArr(arr){
    let min_val=NaN;
    for(let i=0; i<arr.length; i++){
        for(let j=0; j<arr.length; j++)
           if(arr[i] < arr[j]){
              min_val = arr[i];
              arr[i]= arr[j];
              arr[j] = min_val;
           }
    }
}

function selectionSort(arr) {
    let min_val = NaN;
    for (let i = 0; i < arr.length-1; i++) {
        min_val = i; // Assume the current index holds the minimum value

        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[min_val]) {
                min_val = arr[j]; // Update the index of the new minimum
            }
        }
        let temp = arr[i];
        arr[i] = arr[min_val];
        arr[min_val] = temp;
    }
}

function printArray(arr) {
    console.log('==========');
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
    console.log('==========');
}