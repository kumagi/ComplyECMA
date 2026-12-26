/*---
description: jint ArrayTests::ArrayFromThrowingMapperClosesIterator
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var closed = false;
var iterable = {};
iterable[Symbol.iterator] = function () {
    var i = 0;
    return {
        next: function () { return { value: i++, done: i > 5 }; },
        return: function () { closed = true; return { done: true }; }
    };
};
try { Array.from(iterable, function (x) { if (x === 2) { throw new Error('boom'); } return x; }); } catch (e) { }
checkEval(closed, "true");

;__ce.end(undefined);
