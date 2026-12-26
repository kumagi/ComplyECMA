/*---
description: jint DestructuringTests::ObjectRestFromPrimitiveCopiesOwnEnumerableProperties
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var { ...r1 } = 'ab'; JSON.stringify(r1)
;
var { 0: first, ...r2 } = 'ab'; checkEval(first + '|' + JSON.stringify(r2), "a|{\"1\":\"b\"}");
var { ...r3 } = 42; checkEval(JSON.stringify(r3), "{}");
var q; (({ ...q } = 'ab')); checkEval(JSON.stringify(q), "{\"0\":\"a\",\"1\":\"b\"}");
checkEval((function({ ...p }) { return JSON.stringify(p); })('ab'), "{\"0\":\"a\",\"1\":\"b\"}");

;__ce.end(undefined);
