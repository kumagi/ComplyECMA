/*---
description: go-quickjs TestArrayBufferViewsAlias
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		const b = new ArrayBuffer(8);
		const x = new Int32Array(b), y = new Int32Array(b);
		x[0] = 7;
		checkEval(y[0], "7");
});

testCase(1, function () {

		const a = new Int32Array([1,2,3]);
		const s = a.subarray(0,1); s[0] = 9; checkEval(a[0], "9");
});

testCase(2, function () {

		const a = new Int32Array([1,2,3]);
		const s = a.slice(0,1); s[0] = 9; checkEval(a[0], "1");
});

;__ce.end(undefined);
