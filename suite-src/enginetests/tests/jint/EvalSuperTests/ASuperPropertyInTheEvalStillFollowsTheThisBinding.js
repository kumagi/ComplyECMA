/*---
description: jint EvalSuperTests::ASuperPropertyInTheEvalStillFollowsTheThisBinding
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class B { m() { return [eval("super.constructor.name"), eval("(() => super.constructor.name)()")].join(","); } }
var result = new B().m();
;
checkEval(result, "Object,Object");

;__ce.end(undefined);
