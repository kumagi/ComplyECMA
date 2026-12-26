/*---
description: jint ArrayReadThroughHolesTests::FindReadsAnIndexOnlyAGetterOnTheChainAnswers
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = Object.create({ get 1() { return "G"; } });
o.length = 2; o[0] = "a";
var seen = [];
Array.prototype.find.call(o, function (v) { seen.push(v); });
Array.prototype.findLast.call(o, function (v) { seen.push(v); });
checkEval(seen.join(), "a,G,G,a");

;__ce.end(undefined);
