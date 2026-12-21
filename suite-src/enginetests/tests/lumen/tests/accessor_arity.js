/*---
description: lumen tests::accessor_arity
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
({get x(){return 5}}).x
;
var v; var o={set x(n){v=n}}; o.x=7; checkEval(v, "7");
class C{get y(){return 3}}; checkEval(new C().y, "3");
({set x(v=1){}}); checkEval('ok', "ok");

;__ce.end(undefined);
