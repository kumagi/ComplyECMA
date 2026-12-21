/*---
description: go-quickjs TestResizableArrayBuffer
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var b = new ArrayBuffer(2, {maxByteLength: 8}); var r = [b.resizable, b.maxByteLength, b.byteLength];
		  b.resize(6); r.push(b.byteLength); b.resize(1); r.push(b.byteLength); checkEval(r.join(), "true,8,2,6,1");
});

testCase(1, function () {
var b = new ArrayBuffer(2); checkEval([b.resizable, b.maxByteLength].join(), "false,2");
});

testCase(2, function () {
var b = new ArrayBuffer(2, {maxByteLength: 4}); new Uint8Array(b).fill(9);
		  b.resize(1); b.resize(4); checkEval([...new Uint8Array(b)].join(), "9,0,0,0");
});

testCase(3, function () {
var errs = [];
		  for (var f of [() => new ArrayBuffer(4, {maxByteLength: 2}),
		                 () => new ArrayBuffer(0, {maxByteLength: 2 ** 50}),
		                 () => new ArrayBuffer(0, {maxByteLength: 2}).resize(3),
		                 () => new ArrayBuffer(2).resize(1)]) {
		    try { f() } catch (e) { errs.push(e.constructor.name) }
		  }
		  checkEval(errs.join(), "RangeError,RangeError,RangeError,TypeError");
});

testCase(4, function () {
var b = new ArrayBuffer(2, {maxByteLength: 8});
		  checkEval([b.transfer().resizable, new ArrayBuffer(2, {maxByteLength: 8}).transferToFixedLength().resizable].join(), "true,false");
});

testCase(5, function () {
var b = new ArrayBuffer(4, {maxByteLength: 8});
		  var track = new Uint8Array(b), fixed = new Uint8Array(b, 1, 2), off = new Uint8Array(b, 2);
		  var r = []; var see = () => r.push([track.length, fixed.length, fixed.byteOffset, off.length].join("/"));
		  see(); b.resize(6); see(); b.resize(2); see(); b.resize(1); see(); b.resize(4); see(); checkEval(r.join(" "), "4/2/1/2 6/2/1/4 2/0/0/0 1/0/0/0 4/2/1/2");
});

testCase(6, function () {
var b = new ArrayBuffer(4, {maxByteLength: 8}); var fixed = new Uint8Array(b, 0, 4); b.resize(2);
		  var errs = [];
		  for (var f of [() => fixed.fill(1), () => fixed.at(0), () => [...fixed]]) {
		    try { f() } catch (e) { errs.push(e.constructor.name) }
		  }
		  checkEval(errs.join() + "|" + fixed[0] + "|" + Object.keys(fixed).length, "TypeError,TypeError,TypeError|undefined|0");
});

testCase(7, function () {
var b = new ArrayBuffer(4, {maxByteLength: 8}); var s = new Uint8Array(b).subarray(1);
		  b.resize(8); checkEval(s.length, "7");
});

testCase(9, function () {
var b = new ArrayBuffer(0, {maxByteLength: 1}); var ta = new Int8Array(b);
		  ta[0] = {valueOf() { b.resize(1); return 100 }}; checkEval(ta[0], "100");
});

testCase(10, function () {
var b = new ArrayBuffer(1, {maxByteLength: 4}); var ta = new Int8Array(b);
		  ta.fill({valueOf() { b.resize(4); return 5 }}); checkEval([...ta].join(), "5,0,0,0");
});

testCase(11, function () {
var b = new ArrayBuffer(4, {maxByteLength: 8}); var ta = new Uint8Array(b); ta.set([0, 1, 2, 3]);
		  ta.copyWithin({valueOf() { b.resize(3); return 2 }}, 1); checkEval([...ta].join(), "0,1,1");
});

testCase(12, function () {
var b = new ArrayBuffer(4, {maxByteLength: 8}); var errs = [];
		  for (var ta of [new Uint8Array(b), new Uint8Array(b, 0, 0)]) {
		    try { Object.freeze(ta) } catch (e) { errs.push(e.constructor.name) }
		    errs.push(Reflect.preventExtensions(ta));
		  }
		  checkEval(errs.join(), "TypeError,false,TypeError,false");
});

testCase(13, function () {
checkEval(ArrayBuffer.prototype.resize.length, "1");
});

;__ce.end(undefined);
