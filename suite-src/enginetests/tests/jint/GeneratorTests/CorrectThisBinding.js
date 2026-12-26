/*---
description: jint GeneratorTests::CorrectThisBinding
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var generator = function * () { yield 5; yield 6; };
;
var iterator = { g: generator, x: 5, y: 6 }.g(); var item = iterator.next();
;
checkEval(item.value, "5");
checkEval(item.done, "false");
item = iterator.next();
;
checkEval(item.value, "6");
checkEval(item.done, "false");
item = iterator.next();
;
checkEval(item.value === void undefined, "true");
checkEval(item.done, "true");

;__ce.end(undefined);
