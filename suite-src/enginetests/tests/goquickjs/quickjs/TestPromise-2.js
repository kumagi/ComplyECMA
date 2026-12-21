/*---
description: go-quickjs TestPromise
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = []; Promise.resolve().then(() => r.push(1)).then(() => r.push(2))
;
checkAsync(function () {
return r.join(",");
}, "1,2");

;__ce.end(undefined, $DONE);
