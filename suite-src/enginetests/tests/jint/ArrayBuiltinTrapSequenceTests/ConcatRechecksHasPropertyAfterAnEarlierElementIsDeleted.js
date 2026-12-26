/*---
description: jint ArrayBuiltinTrapSequenceTests::ConcatRechecksHasPropertyAfterAnEarlierElementIsDeleted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = [1, 2, 3];
a.constructor = {
    [Symbol.species]: function (...args) {
        return new Proxy(new Array(...args), {
            defineProperty(t, k, d) {
                if (k === '0') delete a[1];
                return Reflect.defineProperty(t, k, d);
            }
        });
    }
};
var p = a.concat();
checkEval([0 in p, 1 in p, 2 in p].join(','), "true,false,true");

;__ce.end(undefined);
