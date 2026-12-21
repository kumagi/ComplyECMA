/*---
description: go-quickjs TestArrayFromAsync
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r;Array.fromAsync([Promise.resolve(1), 2]).then(a => r = a.join(","))
;
checkAsync(function () {
return String(r);
}, "1,2");

;__ce.end(undefined, $DONE);
