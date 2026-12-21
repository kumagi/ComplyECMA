/*---
description: go-quickjs TestClassPrototypeIsFixed
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var d = Object.getOwnPropertyDescriptor(class {}, "prototype");
		  checkEval([d.writable, d.enumerable, d.configurable].join(","), "false,false,false");
});

testCase(1, function () {
var d = Object.getOwnPropertyDescriptor(function () {}, "prototype");
		  checkEval([d.writable, d.enumerable, d.configurable].join(","), "true,false,false");
});

testCase(2, function () {
class C {} var p = C.prototype; C.prototype = {}; checkEval(C.prototype === p, "true");
});

testCase(3, function () {
checkEval((0, eval)("try { class C { static [\"prototype\"]() {} } } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("try { class C { static get [\"prototype\"]() {} } } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
checkEval((0, eval)("try { class C { static [\"prototype\"] = 1 } } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval(({["prototype"]: 1}).prototype, "1");
});

;__ce.end(undefined);
