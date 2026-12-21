/*---
description: go-quickjs TestOperatorCoercionAndImmediates
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () {
		var calls = [];
		function mk(name, v) { return { valueOf() { calls.push(name); return v; } }; }
		var a = mk("a", 6), b = mk("b", 3);
		var r = [a & b, a | 1, a << b, a >> 1, a >>> b, a ^ b, a - b, a * 2, a + b];
		return JSON.stringify(r) + " " + calls.join("");
	})(), "[2,7,48,3,0,5,3,12,9] abaabaabababaab");
});

testCase(1, function () {
checkEval((function () {
		var s = "5", n = null, u, o = { valueOf() { return 12; } }, neg = -1, f = 3.7, huge = 2 ** 40 + 3;
		var r = [s + 1, s - 1, s * 2, n + 1, u + 1, o + 1, o & 4, o >> 1, neg >>> 0, neg >> 31, f | 0, f & 1,
			huge | 0, huge >>> 1, 1 << 31, (1 << 31) >> 31, 7 >> -1, 7 << 33, -8 >>> 1, 0.5 + 1, NaN | 0, Infinity & 1];
		var errs = [];
		for (var e of [() => 5n & 1, () => 5n + 1, () => 5n >> 1]) {
			try { e(); errs.push("none"); } catch (x) { errs.push(x.constructor.name); }
		}
		return JSON.stringify([r, errs]);
	})(), "[[\"51\",4,10,1,null,13,4,6,4294967295,-1,3,1,3,1,-2147483648,-1,0,14,2147483644,1.5,0,0],[\"TypeError\",\"TypeError\",\"TypeError\"]]");
});

;__ce.end(undefined);
