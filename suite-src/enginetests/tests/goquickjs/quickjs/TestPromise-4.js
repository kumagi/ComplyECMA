/*---
description: go-quickjs TestPromise
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.resolve(1).then(() => { throw "t" }).catch(e => r = "got" + e)
;
checkAsync(function () {
return r;
}, "gott");

;__ce.end(undefined, $DONE);
