/*---
description: go-quickjs TestUnhandledRejection
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Promise.reject(new Error("nobody wants me")), "[object Promise]");
});

testCase(1, function () {
checkEval(new Promise((_, reject) => reject(new Error("from an executor"))), "[object Promise]");
});

testCase(2, function () {
checkEval((async () => { throw new Error("from an async function") })(), "[object Promise]");
});

testCase(3, function () {
const p = Promise.reject(new Error("taken")); checkEval(p.catch(() => {}), "[object Promise]");
});

testCase(4, function () {
checkEval(Promise.reject(new Error("caught")).catch(() => {}), "[object Promise]");
});

testCase(5, function () {
checkEval(Promise.reject(new Error("through a chain")).then(() => {}), "[object Promise]");
});

testCase(6, function () {
checkEval(Promise.resolve().then(() => { throw new Error("thrown in a reaction") }), "[object Promise]");
});

;__ce.end(undefined);
