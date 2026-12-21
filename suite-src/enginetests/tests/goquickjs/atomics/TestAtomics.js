/*---
description: go-quickjs TestAtomics
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var ta = new Int32Array(new SharedArrayBuffer(8));
		  checkEval([Atomics.store(ta, 0, 5), Atomics.add(ta, 0, 2), Atomics.sub(ta, 0, 1), Atomics.and(ta, 0, 3),
		   Atomics.or(ta, 0, 8), Atomics.xor(ta, 0, 1), Atomics.exchange(ta, 0, 42), Atomics.load(ta, 0)].join(), "5,5,7,6,2,10,11,42");
});

testCase(1, function () {
var ta = new Uint8Array(4); checkEval([Atomics.compareExchange(ta, 0, 256, 7), ta[0],
		   Atomics.compareExchange(ta, 0, 1, 9), ta[0]].join(), "0,7,7,7");
});

testCase(2, function () {
var ta = new Uint8Array(1); checkEval([Atomics.store(ta, 0, 300.7), ta[0], Object.is(Atomics.store(ta, 0, -0), 0)].join(), "300,44,true");
});

testCase(3, function () {
var ta = new BigInt64Array(1); checkEval([Atomics.add(ta, 0, 5n), Atomics.load(ta, 0)].join(), "0,5");
});

testCase(4, function () {
var errs = [];
		  for (var f of [() => Atomics.add(new Float64Array(1), 0, 1), () => Atomics.add(new Uint8ClampedArray(1), 0, 1),
		                 () => Atomics.load(new Int32Array(1), 1), () => Atomics.wait(new Int32Array(1), 0, 0, 0),
		                 () => Atomics.notify(new Uint8Array(1), 0), () => Atomics.pause(1.5)]) {
		    try { f() } catch (e) { errs.push(e.constructor.name) }
		  }
		  checkEval(errs.join(), "TypeError,TypeError,RangeError,TypeError,TypeError,TypeError");
});

testCase(5, function () {
var ta = new Int32Array(new SharedArrayBuffer(4));
		  checkEval([Atomics.wait(ta, 0, 1), Atomics.wait(ta, 0, 0, 0), Atomics.notify(ta, 0), Atomics.isLockFree(4),
		   Atomics.isLockFree(3), Atomics.pause(), Object.prototype.toString.call(Atomics)].join(), "not-equal,timed-out,0,true,false,,[object Atomics]");
});

;__ce.end(undefined);
