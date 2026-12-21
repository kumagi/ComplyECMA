/*---
description: go-quickjs TestForOfIteration
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let t = 0; for (const x of [1,2,3]) t += x; checkEval(t, "6");
});

testCase(1, function () {
let s = ''; for (const c of 'abc') s += c + '.'; checkEval(s, "a.b.c.");
});

;__ce.end(undefined);
