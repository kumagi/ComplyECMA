/*---
description: go-quickjs TestArrayFromAsync
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r;Array.fromAsync([1]).then(a => r = a instanceof Array)
;
checkAsync(function () {
return String(r);
}, "true");

;__ce.end(undefined, $DONE);
