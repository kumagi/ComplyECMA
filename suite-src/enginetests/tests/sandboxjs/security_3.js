/*---
description: SandboxJS security_3
info: source=SandboxJS license=MIT rev=11790c48
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
checkEval((() => {}).anything = 1, "1");
});

testCase(3, function () {
checkEval(({}).__defineGetter__('a', () => 1 ) || 'ok', "ok");
});

testCase(4, function () {
checkEval((() => {}).__defineGetter__('a', () => 1 ) || 'ok', "ok");
});

testCase(5, function () {
checkEval(({}).toString.__defineGetter__('a', () => 1 ) || 'ok', "ok");
});

testCase(6, function () {
checkEval((function () {
const arr=[Array.prototype]; arr[0].polluted = 1; return [].polluted;
})(), "1");
});

testCase(8, function () {
checkEval((function () {
function x() {}; x.prototype.permitted = true; return new x().permitted;
})(), "true");
});

testCase(9, function () {
checkEval((function () {
function x() {}; const y = new x(); y.__proto__.permitted = true; return y.permitted;
})(), "true");
});

testCase(10, function () {
checkEval((function () {
function x() {}; const y = new x(); y.__proto__.__proto__.forbidden = true; return y.forbidden;
})(), "true");
});

testCase(14, function () {
checkEval((function () {
const a = Function; a.anything = 1; return a.anything;
})(), "1");
});

;__ce.end(undefined);
