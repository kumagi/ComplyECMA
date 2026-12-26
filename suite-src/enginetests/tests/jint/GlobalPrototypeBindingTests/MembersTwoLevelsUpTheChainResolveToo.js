/*---
description: jint GlobalPrototypeBindingTests::MembersTwoLevelsUpTheChainResolveToo
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.setPrototypeOf(globalThis, Object.create({ deep: 7 }));
;
checkEval(deep, "7");
checkEval(typeof deep, "number");
checkEval((function () { return deep; })(), "7");

;__ce.end(undefined);
