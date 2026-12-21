/*---
description: go-quickjs TestStrictBodyConstrainsTheFunctionName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((0, eval)("try { eval(\"function eval() {}\"); \"ok\" } catch (e) { e.constructor.name }"), "ok");

;__ce.end(undefined);
