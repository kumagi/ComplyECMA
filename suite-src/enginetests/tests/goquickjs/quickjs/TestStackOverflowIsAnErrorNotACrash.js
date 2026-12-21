/*---
description: go-quickjs TestStackOverflowIsAnErrorNotACrash
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("RangeError", function () {
function f() { return f(); } f()
});

;__ce.end(undefined);
