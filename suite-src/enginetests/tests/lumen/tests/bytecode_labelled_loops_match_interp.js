/*---
description: lumen tests::bytecode_labelled_loops_match_interp
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(){ var i=0; a: while(i<3){ i++; continue a; } return i; } checkEval(f(), "3");

;__ce.end(undefined);
