/*---
description: go-quickjs TestPromiseOrderingIsAlwaysAsynchronous
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var order = []; Promise.resolve().then(() => order.push("micro")); order.push("sync")
;
checkAsync(function () {
return order.join(",");
}, "sync,micro");

;__ce.end(undefined, $DONE);
