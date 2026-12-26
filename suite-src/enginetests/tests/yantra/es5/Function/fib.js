/*---
description: yantra es5/Function/fib.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
function fib(n) {
    if (n <= 1)
        return 0;
    if (n === 2)
        return 1;
    return fib(n - 1) + fib(n - 2);
}

assert.strictEqual(fib(5),3);
;__ce.end(undefined);
