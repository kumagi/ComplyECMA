/*---
description: jint StringIterationTests::ForAwaitOverAStringHonoursAnAsyncIterator
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var out = null;
Object.defineProperty(String.prototype, Symbol.asyncIterator, {
    configurable: true,
    value: function () { return ['A', 'B'][Symbol.iterator](); }
});
(async function () {
    var r = [];
    for await (var c of 'hi') r.push(c);
    out = JSON.stringify(r);
})();
;
checkAsync(function () {
return out;
}, "[\"A\",\"B\"]");

;__ce.end(undefined, $DONE);
