/*---
description: jint StringAppendInPlaceTests::StringsAGeneratorYieldedKeepTheirText
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* g() { var s = 'a'; s += 'b'; s += 'c'; yield [s, () => { s += 'X'; }]; s += 'd'; s += 'e'; yield s; }
var it = g();
var [first, append] = it.next().value;
append();
var second = it.next().value;
append();
checkEval(first + '|' + second, "abc|abcXde");

;__ce.end(undefined);
