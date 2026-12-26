/*---
description: jint RegExpEngineRegressionTests::GatedScriptShapesMatchAsBefore
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval(/[A-Z]+/i.exec('1 aBc').index === 2 && /[a-z]+/.exec('ABC def').index === 4, "true");

;__ce.end(undefined);
