/*---
description: go-quickjs TestLabeledBreakAndContinue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		let count = 0;
		outer: for (let i = 0; i < 3; i++) {
			for (let j = 0; j < 3; j++) {
				if (j === 1) continue outer;
				count++;
			}
		}
		checkEval(count, "3");
});

testCase(1, function () {

		let count = 0;
		outer: for (let i = 0; i < 3; i++) {
			for (let j = 0; j < 3; j++) {
				if (i === 1) break outer;
				count++;
			}
		}
		checkEval(count, "3");
});

testCase(2, function () {

		let n = 0, log = [];
		for (;;) L: { n++; if (n > 5) throw new Error("looped"); if (n < 3) break L; log.push("n" + n); break; }
		let m = 0;
		for (;;) L2: { m++; if (m > 5) throw new Error("looped"); if (m === 2) break; }
		let k = 0;
		while (true) L3: { if (k > 9) throw new Error("looped"); k++; switch (k) { case 1: break; case 2: break L3; default: { break; } } if (k === 4) break; }
		let s = "";
		for (const c of "abc") B: { if (c === "b") break B; s += c; }
		checkEval(n + " " + m + " " + k + " " + s + " " + log.join(), "3 2 4 ac n3");
});

;__ce.end(undefined);
