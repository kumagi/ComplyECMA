/*---
description: go-quickjs TestTypedArraySortOwnsItsValues
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		Array.prototype.sort = function () { delete this[0]; return this };
		Array.prototype.reverse = () => "x";
		Array.prototype.toSorted = () => [5, , 7];
		Array.prototype.toReversed = () => [];
		checkEval([new Uint8Array([3, 1, 2]).sort().join(), new Uint8Array([1, 2]).reverse().join(),
		 new Uint8Array([3, 1, 2]).toSorted().join(), new Uint8Array([1, 2]).toReversed().join()].join(" | "), "1,2,3 | 2,1 | 1,2,3 | 2,1");
});

testCase(1, function () {

		const b = new ArrayBuffer(4, {maxByteLength: 4}); const a = new Uint8Array(b); a.set([4, 3, 2, 1]);
		a.sort((x, y) => { b.resize(2); return x - y });
		checkEval([a.join(), new Float64Array([10, 9, NaN, -0, 0, -1]).sort().join(),
		 new BigInt64Array([3n, -1n, 2n]).toSorted().join()].join(" | "), "1,2 | -1,0,0,9,10,NaN | -1,2,3");
});

testCase(2, function () {
checkEval((0, eval)("try { Int8Array.prototype.sort.call({}, 5) } catch (e) { e.constructor.name }"), "TypeError");
});

;__ce.end(undefined);
