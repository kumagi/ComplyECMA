/*---
description: go-quickjs TestBuiltinsDoNotForward
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d = new Date(2000, 5, 15); d.setYear({ valueOf() { d.setTime(NaN); return 1 } }); checkEval(d.getMonth() + " " + d.getDate() + " " + d.getFullYear(), "5 15 1901");

;__ce.end(undefined);
