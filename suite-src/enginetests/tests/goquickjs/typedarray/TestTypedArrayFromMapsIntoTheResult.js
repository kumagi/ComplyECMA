/*---
description: go-quickjs TestTypedArrayFromMapsIntoTheResult
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Int8Array.from([1, 2, 3], function (v) { return v * 2 })), "2,4,6");
});

testCase(1, function () {
var seen = []
		  Int8Array.from([1, 2], function (v, i) { seen.push(v + ":" + i + ":" + this.tag); return v },
		    {tag: "t"})
		  checkEval(seen.join(), "1:0:t,2:1:t");
});

testCase(2, function () {
var ab = new ArrayBuffer(3)
		  var target = new Int8Array(ab)
		  var result = Int32Array.from.call(function () { return target }, [0, 1, 2], function (v) {
		    if (v === 1) { ab.transfer() }
		    return v + 10
		  })
		  checkEval(String(result === target) + "," + result.length, "true,0");
});

testCase(3, function () {
checkEval(String(Int8Array.from(new Set([3, 4]))), "3,4");
});

testCase(4, function () {
checkEval((0, eval)("try { Int8Array.from([1], 1); \"no error\" }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
