/*---
description: go-quickjs TestRejectionHandlerQueuesRejection
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
Promise.resolve().then(() => { throw "second" })
;
checkAsync(function () {
return Promise.reject("first");
}, "[object Promise]");

;__ce.end(undefined, $DONE);
