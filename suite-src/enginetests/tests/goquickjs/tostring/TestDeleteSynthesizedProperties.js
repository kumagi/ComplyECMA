/*---
description: go-quickjs TestDeleteSynthesizedProperties
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Reflect.deleteProperty(new String("str"), "length")), "false");
});

testCase(1, function () {
checkEval(String(Reflect.deleteProperty(new String("str"), "0")), "false");
});

testCase(2, function () {
checkEval(String(Reflect.deleteProperty(new String("str"), "5")), "true");
});

testCase(3, function () {
checkEval(String(Reflect.deleteProperty([], "length")), "false");
});

testCase(4, function () {
var a = [1, 2]; checkEval(String(delete a[0]) + "," + a.length + "," + (0 in a), "true,2,false");
});

testCase(5, function () {
var o = {}; checkEval(String(delete o.missing), "true");
});

testCase(6, function () {
checkEval((function () { "use strict"
		  try { delete new String("x")[0]; return "no error" }
		  catch (e) { return e.constructor.name } })(), "TypeError");
});

;__ce.end(undefined);
