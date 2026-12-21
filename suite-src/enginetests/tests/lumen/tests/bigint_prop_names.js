/*---
description: lumen tests::bigint_prop_names
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
({1n:5})[1]
;
checkEval(({1n:5})['1'], "5");
checkEval(({100n:'x'})[100], "x");
var o={2n:'a',3n:'b'}; checkEval(o[2]+o[3], "ab");
class C{1n=9}; checkEval(new C()[1], "9");

;__ce.end(undefined);
