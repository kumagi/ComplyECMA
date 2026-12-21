/*---
description: duk dev/test-dev-array-rep-trick.js
info: source=duktape license=MIT rev=3afa016 kind=output-compare
includes: [host.js, duktape.js]
flags: [noStrict]
---*/
/*===
10 x
10 y
100000 x
100000 y
===*/

/* String repeat can be implemented with an array join. */

function dump(x) {
    var ch = '?'
    if (x.length > 0) {
        ch = x.charAt(0);
        for (var i = 0; i < x.length; i++) {
            if (x.charAt(i) !== ch) {
                throw new Error('error in string');
            }
        }
    }
    print(x.length, ch);
}

dump(Array.prototype.join.call({ length: 10 + 1 }, 'x'));
var arr = []; arr.length = 10 + 1;
dump(arr.join('y'));

dump(Array.prototype.join.call({ length: 100000 + 1 }, 'x'));
var arr = []; arr.length = 100000 + 1;
dump(arr.join('y'));


;__ce.end("10 x\n10 y\n100000 x\n100000 y\n");
