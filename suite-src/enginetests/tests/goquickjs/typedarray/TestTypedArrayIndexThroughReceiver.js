/*---
description: go-quickjs TestTypedArrayIndexThroughReceiver
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var env = Object.create(new Int32Array(10))
		  env[99] = 1
		  checkEval(String(Object.getOwnPropertyDescriptor(env, "99")), "undefined");
});

testCase(1, function () {
var env = Object.create(new Int32Array(10))
		  env.NaN = 1
		  checkEval(String(Object.getOwnPropertyDescriptor(env, "NaN")), "undefined");
});

testCase(2, function () {
var env = Object.create(new Int32Array(10))
		  env["1.5"] = 1
		  checkEval(String(Object.getOwnPropertyDescriptor(env, "1.5")), "undefined");
});

testCase(3, function () {
var env = Object.create(new Int32Array(10))
		  env[0] = 7
		  checkEval(env.hasOwnProperty("0") + "," + env[0], "true,7");
});

testCase(4, function () {
var env = Object.create(new Int32Array(10))
		  env.x = 1
		  checkEval(env.hasOwnProperty("x") + "," + env.x, "true,1");
});

;__ce.end(undefined);
