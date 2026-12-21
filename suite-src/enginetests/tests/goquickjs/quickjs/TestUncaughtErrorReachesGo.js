/*---
description: go-quickjs TestUncaughtErrorReachesGo
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
throw new TypeError("bad thing")
});

;__ce.end(undefined);
