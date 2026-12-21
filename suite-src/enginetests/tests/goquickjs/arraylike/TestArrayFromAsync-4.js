/*---
description: go-quickjs TestArrayFromAsync
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r;Array.fromAsync([1, 2], async x => x * 3).then(a => r = a.join(","))
;
checkAsync(function () {
return String(r);
}, "3,6");

;__ce.end(undefined, $DONE);
