/*---
description: go-quickjs TestForInIteration
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let s = ''; for (const k in {a:1, b:2}) s += k; checkEval(s, "ab");

;__ce.end(undefined);
