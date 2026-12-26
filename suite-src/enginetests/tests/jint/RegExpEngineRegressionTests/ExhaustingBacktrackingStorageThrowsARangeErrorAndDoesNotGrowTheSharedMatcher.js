/*---
description: jint RegExpEngineRegressionTests::ExhaustingBacktrackingStorageThrowsARangeErrorAndDoesNotGrowTheSharedMatcher
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
try { /"(?:[^"\\]|\\.)*(?=")"/.exec('"' + 'a'.repeat(2000000) + '"'); 'no error' }
catch (e) { e.name + ': ' + e.message }
;
checkEval(/"(?:[^"\\]|\\.)*(?=")"/.exec('x"ab"y')[0], "\"ab\"");

;__ce.end(undefined);
