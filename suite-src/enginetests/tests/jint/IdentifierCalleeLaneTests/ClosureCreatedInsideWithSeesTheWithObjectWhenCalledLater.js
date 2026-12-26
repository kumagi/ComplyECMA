/*---
description: jint IdentifierCalleeLaneTests::ClosureCreatedInsideWithSeesTheWithObjectWhenCalledLater
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f() { return 'global'; }
const o = { f() { return 'with'; } };
let g;
with (o) { g = function () { return f(); }; }
checkEval(g(), "with");

;__ce.end(undefined);
