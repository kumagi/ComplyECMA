/*---
description: lumen tests::arrow_inherits_lexical_new_target
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var out = [];
             function F() { out.push(typeof new.target, (_ => typeof new.target)()); }
             F();
             new F();
             checkEval(out.join(','), "undefined,undefined,function,function");

;__ce.end(undefined);
