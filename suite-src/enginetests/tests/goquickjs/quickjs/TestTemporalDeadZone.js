/*---
description: go-quickjs TestTemporalDeadZone
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkThrows("ReferenceError", function () {
{ x; let x = 1; }
});

;__ce.end(undefined);
