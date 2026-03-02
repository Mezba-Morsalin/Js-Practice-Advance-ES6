function counter (himself) {
    let count = 0;
    function innerCounter () {
        count ++;
        console.log("Inner Counter is",himself, count);
    }
    return innerCounter;
}
const result = counter("Mejbah");
const result2 = counter("Vinicius");
result()
result2()
result()
result2()
result2()
result2()
result()
result()