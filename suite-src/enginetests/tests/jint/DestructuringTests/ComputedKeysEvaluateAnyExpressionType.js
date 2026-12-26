/*---
description: jint DestructuringTests::ComputedKeysEvaluateAnyExpressionType
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var calls = 0;
function fb(x, { [(calls++, "k")]: v }) { return v; }
fb(1, { k: 6 }) + ':' + calls;
;
function KeyObj() {} KeyObj.prototype.toString = function() { return 'nk'; };
function fc(x, { [new KeyObj()]: v }) { return v; }
checkEval(fc(1, { nk: 7 }), "7");
var calls2 = 0;
var o = { [(calls2++, 'a')]: 1, [new KeyObj()]: 2 };
var { [(calls2++, 'a')]: a } = o;
checkEval([o.a, o.nk, a, calls2].join(','), "1,2,1,2");
var holder = { key: 'c' };
function tag(strings) { return 't' + strings[0]; }
var o2 = { [holder?.key]: 3, [tag`x`]: 4 };
checkEval([o2.c, o2.tx].join(','), "3,4");

;__ce.end(undefined);
