/*---
description: lumen tests::closures
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function adder(n){ return function(x){ return x + n; }; } adder(10)(5)
;
const inc = x => x + 1; checkEval(inc(inc(0)), "2");

;__ce.end(undefined);
