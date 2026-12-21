/*---
description: go-quickjs TestTypedArrayIndicesAreNotProperties
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Uint8Array([1, 2]); Object.defineProperty(a, "0", {value: 9}); checkEval(String(a[0]), "9");
});

testCase(1, function () {
var a = new Uint8Array([1, 2]); checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(a, "0")), "{\"value\":1,\"writable\":true,\"enumerable\":true,\"configurable\":true}");
});

testCase(2, function () {
var a = new Uint8Array([1, 2]); checkEval(String(Object.getOwnPropertyDescriptor(a, "5")), "undefined");
});

testCase(3, function () {
var a = new Uint8Array([1, 2]); checkEval([("5" in a), ("1" in a)].join(","), "false,true");
});

testCase(4, function () {
var a = new Uint8Array([1, 2]); Uint8Array.prototype[5] = "p"; checkEval([String(a[5]), 5 in a].join(","), "undefined,false");
});

testCase(5, function () {
var a = new Uint8Array([1, 2]); checkEval([delete a[0], delete a[5]].join(","), "false,true");
});

testCase(6, function () {
var a = new Uint8Array([1, 2]); delete a[0]; checkEval(a.join(","), "1,2");
});

testCase(7, function () {
var a = new Uint8Array([1, 2]); a[5] = 7; checkEval(String(a[5]), "undefined");
});

testCase(8, function () {
var a = new Uint8Array([1, 2]); a[5] = 7; checkEval(String(a.hasOwnProperty("5")), "false");
});

testCase(9, function () {
var a = new Uint8Array([1, 2]); a["-0"] = 7; checkEval(String(a["-0"]), "undefined");
});

testCase(10, function () {
var a = new Uint8Array([1, 2]); a["1.5"] = 7; checkEval(String(a["1.5"]), "undefined");
});

testCase(11, function () {
var a = new Uint8Array([1, 2]); a["NaN"] = 7; checkEval(String(a["NaN"]), "undefined");
});

testCase(12, function () {
var a = new Uint8Array([1, 2]); a["01"] = 7; checkEval(String(a["01"]), "7");
});

testCase(13, function () {
var a = new Uint8Array([1, 2]); a[" 1"] = 7; checkEval(String(a[" 1"]), "7");
});

testCase(14, function () {
var a = new Uint8Array([1, 2]); checkEval([("−0" in a), ("01" in a)].join(","), "false,false");
});

testCase(15, function () {
var a = new Uint8Array([1, 2]); var seen = false; a[5] = {valueOf() { seen = true; return 1; }};
		  checkEval(String(seen), "true");
});

testCase(16, function () {
var a = new Uint8Array([1, 2]); checkEval(Object.keys(a).join(","), "0,1");
});

testCase(17, function () {
var a = new Uint8Array([1, 2]); checkEval(a.join(","), "1,2");
});

testCase(18, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2]); Object.defineProperty(a, "0", {get() { return 1; }})
});
});

testCase(19, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2]); Object.defineProperty(a, "0", {value: 9, writable: false})
});
});

testCase(20, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2]); Object.defineProperty(a, "0", {value: 9, configurable: false})
});
});

testCase(21, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2]); Object.defineProperty(a, "0", {value: 9, enumerable: false})
});
});

testCase(22, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2]); Object.defineProperty(a, "5", {value: 1})
});
});

testCase(23, function () {
checkThrows("TypeError", function () {
var a = new Uint8Array([1, 2]); Object.defineProperty(a, "-0", {value: 1})
});
});

;__ce.end(undefined);
