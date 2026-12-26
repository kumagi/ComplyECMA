/*---
description: njs unit::Async_Await_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(7, function () {
checkEval(evalText("async function f1() {try {f(await f1)} catch(e) {}}"), "undefined");
});

testCase(8, function () {
checkEval((async () => (function (){}) `${(async () => 1)(await 1)}`)(), "[object Promise]");
});

testCase(9, function () {
checkEval((async () => (function (){}) `${await 1}`)(), "[object Promise]");
});

testCase(10, function () {
checkEval((async () => ({    x: 7,    t(...a) { return this.x + ':' + a[1]; }}).t`${await 2}`)(), "[object Promise]");
});

;__ce.end(undefined);
