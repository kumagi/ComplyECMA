/*---
description: jint RegExpEngineRegressionTests::QuantifierBoundsBeyondInt32AreAdmitted
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new RegExp('b{' + Number.MAX_SAFE_INTEGER + '}', 'u').test('')
;
checkEval(new RegExp('b{1,' + Number.MAX_SAFE_INTEGER + '}').exec('bbb')[0], "bbb");

;__ce.end(undefined);
