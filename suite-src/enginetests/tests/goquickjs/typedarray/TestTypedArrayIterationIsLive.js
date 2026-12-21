/*---
description: go-quickjs TestTypedArrayIterationIsLive
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = new Int8Array([3, 2, 4, 1])
		  var out = []
		  for (var x of a) { out.push(x); a[1] = 64 }
		  checkEval(out.join(","), "3,64,4,1");
});

testCase(1, function () {
var a = new Int8Array([1, 2])
		  var out = []
		  for (var e of a.entries()) { out.push(e.join(":")); a[1] = 9 }
		  checkEval(out.join(","), "0:1,1:9");
});

testCase(2, function () {
var a = new Int8Array([1, 2]); checkEval([...a.keys()].join(","), "0,1");
});

testCase(3, function () {
var a = new Int8Array([1, 2]); checkEval([...a.values()].join(","), "1,2");
});

testCase(4, function () {
checkEval((0, eval)("var a = new Int8Array(5)\n\t\t  var i = 0\n\t\t  try {\n\t\t    for (var k of a.keys()) { i++; a.buffer.transfer() }\n\t\t    \"no throw\"\n\t\t  } catch (e) { e.constructor.name + \",\" + i }"), "TypeError,1");
});

testCase(5, function () {
checkEval((0, eval)("try { Int8Array.prototype.values.call([]) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(6, function () {
checkEval((0, eval)("try { Int8Array.prototype.keys.call([]) } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
