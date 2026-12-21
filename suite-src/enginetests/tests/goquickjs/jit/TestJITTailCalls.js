/*---
description: go-quickjs TestJITTailCalls
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {
"use strict"; function few(n, x, y) { if (n === 0) return typeof x + typeof y; return few(n - 1, n) }
			function more(n) { if (n === 0) return "done"; return more(n - 1, n, n) }
			let r = ""; for (let k = 0; k < 20; k++) r = few(1000 + k) + more(1000 + k); checkEval(r, "numberundefineddone");
});

testCase(5, function () {
"use strict"; function C(n) { if (n === 0) { this.v = 1; return } return C.call(this, n - 1) }
			let r = 0; for (let k = 0; k < 30; k++) r += new C(40 + k).v; checkEval(r, "30");
});

testCase(7, function () {
"use strict"; function cap(n, acc) { const get = () => n; if (n === 0) return acc; return cap(n - 1, acc + get()) }
			let r = 0; for (let k = 0; k < 20; k++) r += cap(3000, k); checkEval(r, "90030190");
});

testCase(8, function () {
"use strict"; function top(n, a) { if (n === 0) return Math.max(a, 7); return top(n - 1, a + 1) }
			let r = 0; for (let k = 0; k < 20; k++) r += top(1000, k); checkEval(r, "20190");
});

;__ce.end(undefined);
