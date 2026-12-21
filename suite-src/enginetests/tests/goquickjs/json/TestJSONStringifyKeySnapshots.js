/*---
description: go-quickjs TestJSONStringifyKeySnapshots
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var seen = []; var value = {toJSON(k) { seen.push("j:" + typeof k + ":" + k); return 1 }};
		  JSON.stringify({a: value, b: [value]}, function(k, v) { if (v === 1) seen.push("r:" + typeof k + ":" + k); return v });
		  JSON.stringify(value); checkEval(seen.join("|"), "j:string:a|r:string:a|j:string:0|r:string:0|j:string:");
});

testCase(1, function () {
var o = {get a() { this.c = 3; delete this.b; return 1 }, b: 2}; checkEval(JSON.stringify(o), "{\"a\":1}");
});

testCase(2, function () {
var o = {get a() { Object.defineProperty(this, "b", {enumerable: false}); return 1 }, b: 2}; checkEval(JSON.stringify(o), "{\"a\":1,\"b\":2}");
});

testCase(3, function () {
var o = {get a() { delete this.b; return 1 }, b: 2};
		  Object.setPrototypeOf(o, {b: 4}); checkEval(JSON.stringify(o), "{\"a\":1,\"b\":4}");
});

testCase(4, function () {
var o = {z: 0, 2: 2, 1: 1, 4294967294: 3, a: 4};
		  o[Symbol()] = 5; Object.defineProperty(o, "hidden", {value: 6});
		  checkEval(JSON.stringify(o), "{\"1\":1,\"2\":2,\"4294967294\":3,\"z\":0,\"a\":4}");
});

testCase(5, function () {
checkEval(JSON.stringify(new Proxy({a: 1, b: 2}, {
		    ownKeys() { return ["b", "a"] },
		    getOwnPropertyDescriptor(t, k) { return {configurable: true, enumerable: k === "b", value: t[k]} }
		  })), "{\"b\":2}");
});

testCase(6, function () {
var o = {get a() { return JSON.stringify({c: 3, d: 4}) }, b: 2}; checkEval(JSON.stringify(o), "{\"a\":\"{\\\"c\\\":3,\\\"d\\\":4}\",\"b\":2}");
});

;__ce.end(undefined);
