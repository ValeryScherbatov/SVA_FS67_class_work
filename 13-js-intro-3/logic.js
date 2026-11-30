let a = true;
let b = false;
let res = a || b;
console.log(res); //true
res = a && b;
console.log(res); //false
console.log('==========');

a = 'john';
//let nickName = a ? a: 'Anonymous';
let nickName = a || 'Ananimous'
console.log(nickName);
console.log('==========');

greeting();
// setting default falue in case if function fill not get the falue
function greeting(name = 'Anonymous'){
    //name = name || "Ananymous";
    //name = name ?? "Ananymous";

    console.log(`Hello ${name}`);
}