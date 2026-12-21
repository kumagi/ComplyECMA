/*---
description: go-quickjs TestTypedArraySpeciesDefaultIsIntrinsic
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Uint8Array([1, 2, 3]);
		  var calls = 0;
		  Object.defineProperty(Uint8Array.prototype, "constructor",
		      {get: function () { calls += 1 }});
		  var r = a.map(function () { return 0 });
		  checkEval([calls, r.length, Object.getPrototypeOf(r) === Uint8Array.prototype].join(","), "1,3,true");
});

testCase(1, function () {
var a = new Int16Array([1, 2, 3]);
		  Object.defineProperty(Int16Array.prototype, "constructor", {value: undefined});
		  checkEval(a.slice(1).join(",") + "|" + a.filter(function (x) { return x > 1 }).join(","), "2,3|2,3");
});

testCase(2, function () {
Object.defineProperty(Uint8Array.prototype, "constructor", {value: 1});
		  checkEval(Uint8Array.from([1, 2]).join(",") + "|" + Uint8Array.of(3, 4).join(","), "1,2|3,4");
});

;__ce.end(undefined);
