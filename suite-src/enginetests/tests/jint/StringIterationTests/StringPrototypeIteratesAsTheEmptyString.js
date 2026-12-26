/*---
description: jint StringIterationTests::StringPrototypeIteratesAsTheEmptyString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
JSON.stringify([...String.prototype])
;
checkEval(JSON.stringify(Array.from(String.prototype)), "[]");
checkEval((function () { var [a] = String.prototype; return a === undefined; })(), "true");

;__ce.end(undefined);
