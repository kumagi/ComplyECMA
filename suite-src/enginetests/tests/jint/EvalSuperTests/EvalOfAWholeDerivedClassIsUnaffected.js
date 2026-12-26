/*---
description: jint EvalSuperTests::EvalOfAWholeDerivedClassIsUnaffected
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var C = eval("(class extends Object { constructor() { super(); this.ok = 1; } })"); var instance = new C();
;
checkEval(instance.ok, "1");

;__ce.end(undefined);
