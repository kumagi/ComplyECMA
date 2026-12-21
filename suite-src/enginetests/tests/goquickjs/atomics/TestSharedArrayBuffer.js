/*---
description: go-quickjs TestSharedArrayBuffer
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var b = new SharedArrayBuffer(4); checkEval([b.byteLength, b.growable, b.maxByteLength,
		   Object.prototype.toString.call(b), b.slice(1).byteLength, b.slice(1) instanceof SharedArrayBuffer].join(), "4,false,4,[object SharedArrayBuffer],3,true");
});

testCase(1, function () {
var b = new SharedArrayBuffer(2, {maxByteLength: 8}); var ta = new Uint8Array(b); b.grow(6);
		  var r = [b.growable, b.byteLength, ta.length];
		  try { b.grow(4) } catch (e) { r.push(e.constructor.name) }
		  checkEval(r.join(), "true,6,6,RangeError");
});

testCase(2, function () {
var errs = [];
		  for (var f of [() => ArrayBuffer.prototype.slice.call(new SharedArrayBuffer(1)),
		                 () => Object.getOwnPropertyDescriptor(SharedArrayBuffer.prototype, "byteLength").get.call(new ArrayBuffer(1)),
		                 () => new SharedArrayBuffer(1).transfer()]) {
		    try { f() } catch (e) { errs.push(e.constructor.name) }
		  }
		  checkEval(errs.join(), "TypeError,TypeError,TypeError");
});

testCase(3, function () {
var b = new SharedArrayBuffer(2, {maxByteLength: 8});
		  var r = []; for (var ta of [new Uint8Array(b, 0, 0), new Uint8Array(b)]) {
		    try { Object.freeze(ta); r.push("ok") } catch (e) { r.push(e.constructor.name) }
		  }
		  checkEval(r.join(), "ok,TypeError");
});

;__ce.end(undefined);
