/*---
description: jint EvalSuperTests::TheEvalCacheKeepsThePermittedAndForbiddenParsesApart
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
class B { constructor() { log.push("B"); } }
class D extends B { constructor() { eval("super()"); } }
class E { constructor() { try { eval("super()"); log.push("no error"); } catch (e) { log.push(e.name); } } }
new D(); new D(); new E(); new D();
;
checkEval(log.join(','), "B,B,SyntaxError,B");

;__ce.end(undefined);
