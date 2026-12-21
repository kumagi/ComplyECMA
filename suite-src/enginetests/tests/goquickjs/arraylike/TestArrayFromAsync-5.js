/*---
description: go-quickjs TestArrayFromAsync
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r;Array.fromAsync({length: 2, 0: "a", 1: "b"}).then(a => r = a.join(","))
;
checkAsync(function () {
return String(r);
}, "a,b");

;__ce.end(undefined, $DONE);
