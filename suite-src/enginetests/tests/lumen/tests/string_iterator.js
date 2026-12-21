/*---
description: lumen tests::string_iterator
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
typeof String.prototype[Symbol.iterator]
;
checkEval([...'abc'].join(','), "a,b,c");
var it='hi'[Symbol.iterator](); checkEval(it.next().value+it.next().value, "hi");
var r=''; for(var c of 'xyz') r+=c; checkEval(r, "xyz");

;__ce.end(undefined);
