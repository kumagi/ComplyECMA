/*---
description: go-quickjs TestReflectDefinePropertyReportsAndThrows
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("try { Reflect.defineProperty({}, \"a\",\n\t\t    Object.defineProperty({}, \"enumerable\",\n\t\t      {get: function () { throw new RangeError() }})) }\n\t\t  catch (e) { e.constructor.name }"), "RangeError");
});

testCase(1, function () {
checkEval(String(Reflect.defineProperty(Object.preventExtensions({}), "a", {value: 1})), "false");
});

testCase(2, function () {
checkEval(String(Reflect.defineProperty({}, "a", {value: 1})), "true");
});

testCase(3, function () {
checkEval((0, eval)("try { Reflect.defineProperty(1, \"a\", {}) } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
