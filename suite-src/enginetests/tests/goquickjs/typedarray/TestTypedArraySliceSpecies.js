/*---
description: go-quickjs TestTypedArraySliceSpecies
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var bits = new Uint32Array([0, 0, 0x7f812345, 0x80000000])
          var source = new Float32Array(bits.buffer, 4)
          var dest = new Uint32Array([7, 8, 9, 10])
          source.constructor = {[Symbol.species]: function(n) {
            return new Float32Array(dest.buffer, 4, n)
          }}
          source.slice(1, 3)
          checkEval(Array.from(dest, x => x.toString(16)).join(","), "7,7f812345,80000000,a");
});

testCase(1, function () {
var sample, other, counter = 0
		  var ctor = {[Symbol.species]: function (count) {
		    sample.buffer.transfer(); counter++; other = new Int8Array(count); return other
		  }}
		  sample = new Int8Array(0); sample.constructor = ctor
		  var r = sample.slice()
		  checkEval(r.length + "," + (r === other) + "," + counter, "0,true,1");
});

testCase(2, function () {
var sample, counter = 0
		  var ctor = {[Symbol.species]: function (count) {
		    sample.buffer.transfer(); counter++; return new Int8Array(count)
		  }}
		  sample = new Int8Array(4); sample.constructor = ctor
		  checkEval(sample.slice(1, 1).length + "," + counter, "0,1");
});

testCase(3, function () {
checkEval((0, eval)("var sample = new Int8Array(4)\n\t\t  sample.constructor = {[Symbol.species]: function (count) {\n\t\t    sample.buffer.transfer(); return new Int8Array(count)\n\t\t  }}\n\t\t  try { sample.slice() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(4, function () {
checkEval((0, eval)("var sample = new BigInt64Array(4)\n\t\t  sample.constructor = {\n\t\t    [Symbol.species]: function (count) { return new Int8Array(count) },\n\t\t  }\n\t\t  try { sample.slice() } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(5, function () {
var sample = new BigInt64Array(4)
		  sample.constructor = {
		    [Symbol.species]: function (count) { return new Int8Array(count) },
		  }
		  checkEval(sample.slice(1, 1).length + "", "0");
});

;__ce.end(undefined);
