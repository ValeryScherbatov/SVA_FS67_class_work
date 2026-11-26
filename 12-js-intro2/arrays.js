const arr = [1, 2, 3, 'four', 'five', true];
console.log(typeof(arr));
console.log(typeof(arr[2]));
console.log(typeof(arr[4]));
console.log(typeof(arr[5]));
arr[3] = 4;
//console.log(arr);
//arr[10]= 100500
// console.log(arr);
printArray(arr);
console.log(typeof(arr))


function printArray(arr){
    console.log("-------")
    for(let i=0; i<arr.length; i++)
        console.log(arr[i])
    console.log("-------")
}