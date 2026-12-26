/*---
description: brimstone regression/000032.js
info: source=brimstone license=MIT rev=
includes: [t262-assert.js]
flags: [noStrict]
---*/

Number.prototype.f = function () { return 1; };
function caller() { var s = 0; for (var i = 0; i < 20; i++) { s += (7).f(); } return s; }
if (caller() !== 20) throw new Error("bad");