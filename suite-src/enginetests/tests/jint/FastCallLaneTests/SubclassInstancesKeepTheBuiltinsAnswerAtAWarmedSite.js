/*---
description: jint FastCallLaneTests::SubclassInstancesKeepTheBuiltinsAnswerAtAWarmedSite
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class MyMap extends Map {}
class Shouty extends Map { get(k) { return "!" + super.get(k); } }
function f(c, k) { return c.get(k); }
const plain = new Map([["a", 1]]);
f(plain, "a"); f(plain, "a");
const sub = new MyMap([["a", 2]]);
const loud = new Shouty([["a", 3]]);
checkEval([f(sub, "a"), f(sub, "a"), f(loud, "a"), sub instanceof MyMap, sub.size].join(","), "2,2,!3,true,1");

;__ce.end(undefined);
