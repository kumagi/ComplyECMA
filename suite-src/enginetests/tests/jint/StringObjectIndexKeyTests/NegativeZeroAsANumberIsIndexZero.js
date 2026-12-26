/*---
description: jint StringObjectIndexKeyTests::NegativeZeroAsANumberIsIndexZero
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new String('hello');
checkEval([Reflect.has(s, -0), Reflect.has(s, '-0'), s[-0]].join(','), "true,false,h");

;__ce.end(undefined);
