/*---
description: jint ChainedMemberCallBaseTests::ACalleeGetterOnTheChainedBaseSeesTheEvaluatedBaseAsItsReceiver
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var seen = [];
var proto = { get m() { seen.push(this); return function () { return this; }; } };
var o = { a: Object.create(proto) };
var returned = o.a.m();
checkEval([seen.length, seen[0] === o.a, returned === o.a].join(), "1,true,true");

;__ce.end(undefined);
