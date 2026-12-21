/*---
description: go-quickjs TestJSONRejectsCycles
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
const a = {}; a.self = a; JSON.stringify(a)
});

;__ce.end(undefined);
