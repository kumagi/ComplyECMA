/*---
description: go-quickjs TestClassMemberAttributes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C { m() {} get g() {} set s(v) {} }
		  checkEval(Object.keys(C.prototype).length + "," + Object.getOwnPropertyNames(C.prototype).join(","), "0,constructor,m,g,s");
});

testCase(1, function () {
class C { ["m"]() {} get ["g"]() {} set ["s"](v) {} }
		  checkEval(Object.keys(C.prototype).join(",") + "|" +
		  Object.getOwnPropertyNames(C.prototype).join(","), "|constructor,m,g,s");
});

testCase(2, function () {
class C { static m() {} static get g() {} }
		  checkEval(Object.keys(C).length + "," + C.hasOwnProperty("m"), "0,true");
});

testCase(3, function () {
var d = Object.getOwnPropertyDescriptor(class { get x() {} }.prototype, "x");
		  checkEval([d.enumerable, d.configurable, typeof d.get, typeof d.set].join(","), "false,true,function,undefined");
});

testCase(4, function () {
checkEval(Object.keys({m() {}, get g() {}, ["c"]: 1, get ["h"]() {}}).join(","), "m,g,c,h");
});

testCase(5, function () {
class C { f = 1; ["g"] = 2 } checkEval(Object.keys(new C()).join(","), "f,g");
});

testCase(6, function () {
class C { static f = 1; static ["g"] = 2 } checkEval(Object.keys(C).join(","), "f,g");
});

;__ce.end(undefined);
