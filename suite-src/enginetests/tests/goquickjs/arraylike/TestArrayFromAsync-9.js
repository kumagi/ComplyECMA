/*---
description: go-quickjs TestArrayFromAsync
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r;Array.fromAsync([1], 1).catch(e => r = e.constructor.name)
;
checkAsync(function () {
return String(r);
}, "TypeError");

;__ce.end(undefined, $DONE);
