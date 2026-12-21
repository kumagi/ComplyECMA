/*---
description: go-quickjs TestSubarrayConvertsBeforeChecking
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var begin = false, end = false
		  var o1 = {valueOf: function () { begin = true; return 0 }}
		  var o2 = {valueOf: function () { end = true; return 2 }}
		  var s = new Int8Array(2); s.buffer.transfer()
		  var caught = ""
		  try { s.subarray(o1, o2) } catch (e) { caught = e.constructor.name }
		  checkEval(caught + "," + begin + "," + end, "TypeError,true,true");
});

testCase(1, function () {
checkEval(String(new Int8Array([1,2,3,4]).subarray(1, 3)), "2,3");
});

testCase(2, function () {
checkEval(String(new Int8Array([1,2,3,4]).subarray(-2)), "3,4");
});

testCase(3, function () {
var s = new Int8Array([1,2,3,4])
		  var sub = s.subarray(1); sub[0] = 9; checkEval(String(s), "1,9,3,4");
});

;__ce.end(undefined);
