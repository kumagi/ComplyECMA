/*---
description: jint StringIterationTests::ForAwaitOverAStringFallsBackToTheSyncIterator
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var out = null;
(async function () {
    var r = [];
    for await (var c of 'hi') r.push(c);
    out = JSON.stringify(r);
})();
;
checkAsync(function () {
return out;
}, "[\"h\",\"i\"]");

;__ce.end(undefined, $DONE);
