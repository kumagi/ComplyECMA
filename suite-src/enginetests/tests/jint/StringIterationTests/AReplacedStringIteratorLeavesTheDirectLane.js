/*---
description: jint StringIterationTests::AReplacedStringIteratorLeavesTheDirectLane
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.defineProperty(String.prototype, Symbol.iterator, {
    configurable: true, writable: true,
    value: function () { return ['X', 'Y'][Symbol.iterator](); }
});
;
checkEval(JSON.stringify([...'hi']), "[\"X\",\"Y\"]");
checkEval(JSON.stringify(Array.from('hi')), "[\"X\",\"Y\"]");

;__ce.end(undefined);
