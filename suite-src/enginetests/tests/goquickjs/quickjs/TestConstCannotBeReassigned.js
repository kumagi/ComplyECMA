/*---
description: go-quickjs TestConstCannotBeReassigned
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("TypeError", function () {
const a = 1; a = 2;
});

;__ce.end(undefined);
