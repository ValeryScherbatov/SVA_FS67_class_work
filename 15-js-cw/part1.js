let name = "John Doe";
let age = 30;
let isStudent = true;
console.log(name.toUpperCase()); //primitive string  to String and the again primitive
let price = 19.99;
console.log(price.toFixed(2)); //primitive number to Number and the again primitive 
let temp = String(price.toFixed()); //primitive number to String
let temp1 = new String(temp); //primitive string to String object

const arr1 = ["12", "abc", 12, "5.5",{name: "John", age: 30}, [1,2,3], true, null, undefined];
arr2 = [...arr1];

console.log(arr1);
console.log(arr2);
console.log(arr1.slice());

let arr3 = [{name: "John", age: 30}, {name: "Jane", age: 25}, {name: "Bob", age: 45}];
let ar4 = [...arr3];
let arr5 = structuredClone(arr3);
console.log(arr3);
ar4[0].name = "Mike";
console.log(ar4);
console.log(arr5);


function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        return n * factorial(n - 1);
    }
}
let num1 = 1;
let result = factorial(num1);
console.log("The factorial of given number is :" + result);