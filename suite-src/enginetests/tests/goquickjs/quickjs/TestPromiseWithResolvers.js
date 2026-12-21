/*---
description: go-quickjs TestPromiseWithResolvers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class S extends Promise {}
		  checkEval(String(S.withResolvers().promise.constructor === S), "true");
});

testCase(1, function () {
checkEval(String(Promise.withResolvers().promise.constructor === Promise), "true");
});

testCase(2, function () {
checkEval((0, eval)("try { Promise.withResolvers.call({}) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(3, function () {
var r = Promise.withResolvers();
		  checkEval([typeof r.promise, typeof r.resolve, typeof r.reject].join(), "object,function,function");
});

;__ce.end(undefined);
