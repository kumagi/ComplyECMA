/*---
description: go-quickjs TestForAwaitOf
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; (async () => { for await (const v of [1, Promise.resolve(2)]) r += v })()
;
checkAsync(function () {
return r;
}, "12");

;__ce.end(undefined, $DONE);
