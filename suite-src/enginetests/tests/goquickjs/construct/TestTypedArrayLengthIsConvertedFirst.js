/*---
description: go-quickjs TestTypedArrayLengthIsConvertedFirst
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("var newTarget = function () {}.bind(null)\n\t\tObject.defineProperty(newTarget, \"prototype\",\n\t\t  {get: function () { throw new RangeError() }})\n\t\ttry { Reflect.construct(Int8Array, [Symbol()], newTarget) }\n\t\t   catch (e) { e.constructor.name }"), "TypeError");
});

testCase(1, function () {
checkEval((0, eval)("var newTarget = function () {}.bind(null)\n\t\tObject.defineProperty(newTarget, \"prototype\",\n\t\t  {get: function () { throw new RangeError() }})\n\t\ttry { Reflect.construct(Int8Array, [-1], newTarget) }\n\t\t   catch (e) { e.constructor.name }"), "RangeError");
});

testCase(2, function () {
checkEval((0, eval)("var newTarget = function () {}.bind(null)\n\t\tObject.defineProperty(newTarget, \"prototype\",\n\t\t  {get: function () { throw new RangeError() }})\n\t\ttry { Reflect.construct(Int8Array, [2], newTarget) }\n\t\t   catch (e) { e.constructor.name }"), "RangeError");
});

testCase(3, function () {
class T extends Int8Array {}
		  var a = new T(3); checkEval([a.length, a instanceof T].join(","), "3,true");
});

testCase(4, function () {
checkEval([new Int8Array(2).length, new Int8Array([1, 2, 3]).length,
		   new Int8Array(new ArrayBuffer(4)).length].join(","), "2,3,4");
});

testCase(5, function () {
var a = new Int8Array(); checkEval(a.length, "0");
});

;__ce.end(undefined);
