const arr = [9, 2, 4, 1, 5, 2, 9, 1, 2, 0];
printArray(arr);
bubbleSort(arr);
printArray(arr); // 0, 1, 1, 2, 2, 2, 4, 5, 9, 9



function bubbleSort(arr) {
    // TODO bubble sort of array arr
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

function printArray(arr) {
    console.log('==========');
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
    console.log('==========');
}