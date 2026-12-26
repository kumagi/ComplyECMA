/*---
description: yantra es5/Objects/Date/setDate.js
info: source=yantra license=Apache-2.0 rev=
includes: [host.js, zoo-assert.js]
flags: [noStrict]
---*/
var a = new Date(1602066395459);
a.setDate(-1);
assert.strictEqual(29, a.getDate());
assert.strictEqual(1, a.setDate.length);
var val = a.setDate(undefined);
assert(isNaN(val));
assert(isNaN(a.getDate()));


;__ce.end(undefined);
