const greeting = function(name){
    return `Hello ${name}`;
}
console.log(greeting('jhon'));
console.log(greeting);
const fn = greeting;
console.log(fn('peter'));
console.log(typeof(fn));
console.log(typeof(greeting));
console.log('================')

let res = pow2(4);
console.log(res)
console.log(factorial(5));
const fn1 = factorial;
console.log(fn1(4));

// console.log(universalFunction(5));
// console.log(universalFunction(-4));
console.log('================')

// callback function
console.log(universalFunction(-5,factorial,pow2)); //let fn1 =factorial . let fn2 =pow2
console.log(universalFunction(2, pow3, pow2));     //let fn1 = pow3. let fn2 =pow2
console.log(universalFunction(3, a => a**3, a => a**2)); //let a => a**3

res = universalFunction(2,'pow3','pow2');
console.log(res);


function universalFunction(a, fn1, fn2){
    if (typeof a!== 'number' || typeof fn1 !== 'function' || typeof fn2 !== 'function')
    {
        return "Error";
    }
    if (a>0)
        return fn1(a);
    else
        return fn2(a);

}

function pow3(a)
{
    return a**3;
}

function pow2(a){
    return a*a;
}

function factorial(n){
    let res =1;
    for(let i=1; i<=n; i++)
        res *=i;
    return res
}