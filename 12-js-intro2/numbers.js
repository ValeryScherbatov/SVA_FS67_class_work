
let a=0
let b=0;
// console.log(a/b);
// console.log(`10/0 ${typeof(a/b)}: ${a/b}`)
// console.log(`0/0 ${typeof(x/b)}: ${x/b}`)
console.log(`----------`)
res = solution(a,b);
console.log(res);
function solution(a,b){
    let res =a / b;
    if(isNaN(res))
        return 'solution any number';
    if(!isFinite(res)){
        return 'No solution'
    }
    return res;
}