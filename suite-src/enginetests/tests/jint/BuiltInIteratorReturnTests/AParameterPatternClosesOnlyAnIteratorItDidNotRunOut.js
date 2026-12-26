/*---
description: jint BuiltInIteratorReturnTests::AParameterPatternClosesOnlyAnIteratorItDidNotRunOut
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let calls = 0;
const iterable = { [Symbol.iterator]() { let n = 0; return { next() { n++; return { value: n, done: n > 2 }; }, return() { calls++; return {}; } }; } };
const out = [];
(function ([a, b, c]) { })(iterable);
(function ([a, b, c, d]) { })(iterable);
(function ([a, ...rest]) { })(iterable);
out.push(calls);
(function ([a]) { })(iterable);
(function ([]) { })(iterable);
out.push(calls);
checkEval(out.join(), "0,2");

;__ce.end(undefined);
