/*---
description: jint ScopePathTests::WithObjectBetweenReaderAndBindingIsHonoured
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function outer(o) { var x = 'outer'; with (o) { return (() => x)(); } }
checkEval(outer({}) + ',' + outer({ x: 'with' }) + ',' + outer({}), "outer,with,outer");

;__ce.end(undefined);
