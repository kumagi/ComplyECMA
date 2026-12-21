/*---
description: go-quickjs TestPromise
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; new Promise((_, rej) => rej("bad")).catch(e => r = e)
;
checkAsync(function () {
return r;
}, "bad");

;__ce.end(undefined, $DONE);
