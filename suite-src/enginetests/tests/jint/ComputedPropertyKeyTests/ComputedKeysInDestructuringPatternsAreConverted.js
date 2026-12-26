/*---
description: jint ComputedPropertyKeyTests::ComputedKeysInDestructuringPatternsAreConverted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(function ({ [/a/]: x }) { return x; })({ '/a/': 5 })
;
checkEval((function ({ [true]: x }) { return x; })({ 'true': 6 }), "6");
var y; ({ [/a/]: y } = { '/a/': 9 }); checkEval(y, "9");

;__ce.end(undefined);
