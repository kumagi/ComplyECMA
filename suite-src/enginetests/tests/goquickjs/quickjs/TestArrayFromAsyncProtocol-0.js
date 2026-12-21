/*---
description: go-quickjs TestArrayFromAsyncProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
Array.fromAsync([1, Promise.resolve(2), 3]).then(a => { r = a.join() })
;
checkAsync(function () {
return r;
}, "1,2,3");

;__ce.end(undefined, $DONE);
