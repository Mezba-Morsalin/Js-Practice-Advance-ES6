// Passed by value
function passValue (a, b) {
    a = a - 10;
    b = b - 20;
    console.log(a, b)
    return a * b
}
let c = 55;
let d = 60;
console.log(c, d)
const result = passValue(c,d);
console.log(result);

// passed by reference
function passReference (arr1, arr2) {
    arr1[0] = 500;
    arr2[1] = 600;
    const first = arr1[0];
    const second = arr2[1];
    return first + second;
}
const num1 = [800,900,1000];
const num2 = [1100,1200,1300];

console.log(num1, num2);
const result2 = passReference(num1, num2);
// console.log(result2)
console.log(num1, num2);

// Arguments

function findArg (x,y) {
    console.log('Argument', arguments, arguments[0]);
    const arg = [...arguments];
    console.log(arg)
    return x + y;
}
findArg(2,3,4,5,6,)