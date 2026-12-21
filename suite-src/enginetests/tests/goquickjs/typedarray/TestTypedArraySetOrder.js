/*---
description: go-quickjs TestTypedArraySetOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Int8Array(5)
		  var log = []
		  var src = {length: 3}
		  for (var i = 0; i < 3; i++) {
		    (function (i) {
		      Object.defineProperty(src, i, {get() { log.push(a.join()); return 42 + i }})
		    })(i)
		  }
		  a.set(src)
		  checkEval(log.join("|") + " => " + a.join(), "0,0,0,0,0|42,0,0,0,0|42,43,0,0,0 => 42,43,44,0,0");
});

testCase(1, function () {
var a = new Int8Array(3)
		  var src = {length: 2, 0: 7}
		  Object.defineProperty(src, 1, {get() { throw new RangeError() }})
		  try { a.set(src) } catch (e) {}
		  checkEval(a.join(), "7,0,0");
});

testCase(2, function () {
checkEval((0, eval)("var a = new Int8Array(2)\n\t\t  var read = false\n\t\t  var src = {length: 3}\n\t\t  Object.defineProperty(src, 0, {get() { read = true; return 1 }})\n\t\t  try { a.set(src) } catch (e) { e.constructor.name + \",\" + read }"), "RangeError,false");
});

testCase(3, function () {
checkEval((0, eval)("try { new Uint8Array(4).set(new BigInt64Array(0)); }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
var buf = new ArrayBuffer(4)
		  var a = new Int8Array(buf)
		  a.set([1, 2, 3, 4])
		  a.set(new Int8Array(buf, 0, 3), 1)
		  checkEval(a.join(), "1,1,2,3");
});

testCase(5, function () {
checkEval((0, eval)("var a = new Uint8Array(8)\n\t\t  try { a.set(new Uint8Array(2), {valueOf() { a.buffer.transfer(); return 0 }}) }\n\t\t  catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval(String(Int8Array.prototype.set.length), "1");
});

;__ce.end(undefined);
