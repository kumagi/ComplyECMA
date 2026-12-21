/*---
description: lumen tests::eval_lexical_declarations_do_not_leak
info: source=lumen license=MIT rev=e77da3a
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
eval('let x = 1'); typeof x
;
eval('const y = 1'); typeof y
;
eval('class Z {}'); typeof Z
;
eval('var v = 7'); checkEval(v, "7");
eval('function f(){ return 9; }'); checkEval(f(), "9");

;__ce.end(undefined);
