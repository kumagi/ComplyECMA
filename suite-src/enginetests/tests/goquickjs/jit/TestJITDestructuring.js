/*---
description: go-quickjs TestJITDestructuring
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f(a) { let s = 0; for (let i = 0; i < a.length; i++) { const [x, y] = a[i]; s += x + y } return s }
			const a = []; for (let i = 0; i < 500; i++) a.push([i, i * 2]); let r = 0; for (let k = 0; k < 50; k++) r += f(a); checkEval(r, "18712500");
});

testCase(1, function () {
function f(a) { let s = ""; for (let i = 0; i < a.length; i++) { const [x, y = "d", ...rest] = a[i]; s += x + y + rest.length + "," } return s }
			const a = [[1], [1, 2, 3, 4], [, 5], [], [undefined, null]]; let r = ""; for (let k = 0; k < 500; k++) r = f(a); checkEval(r, "1d0,5,NaN,undefinedd0,NaN,");
});

testCase(2, function () {
function f(m, set, str) { let s = 0; for (const [k, v] of m) s += k * v; const [[a, b], [c]] = m; const [p, q] = set; const [c0, c1] = str; return s + a + b + c + p + q + c0 + c1 }
			const m = new Map(), set = new Set([3, 4, 5]); for (let i = 0; i < 50; i++) m.set(i, i + 1); let r = ""; for (let k = 0; k < 300; k++) r = f(m, set, "xy"); checkEval(r, "41659xy");
});

testCase(3, function () {
function* g(n) { for (let i = 0; i < n; i++) yield i } function f(n) { let s = 0; for (let i = 0; i < n; i++) { const [x, y, z] = g(i % 5); s += (x ?? 7) + (y ?? 11) + (z ?? 13) } return s }
			let r = 0; for (let k = 0; k < 50; k++) r += f(300); checkEval(r, "225000");
});

testCase(4, function () {
function f(o, a) { let s = 0; for (let i = 0; i < a.length; i++) { [o.x, o["y"]] = a[i]; s += o.x - o.y } return s }
			const a = []; for (let i = 0; i < 300; i++) a.push([i, 1]); let r = 0; for (let k = 0; k < 50; k++) r += f({}, a); checkEval(r, "2227500");
});

testCase(5, function () {
let closed = 0, nexts = 0; function it(n) { let i = 0; return { [Symbol.iterator]() { return this }, next() { nexts++; return { value: i++, done: i > n } }, return() { closed++; return {} } } }
			function f(n) { let s = 0; for (let i = 0; i < n; i++) { const [a = 0, b = 0] = it(i % 4); s += a + b } return s }
			let r = 0; for (let k = 0; k < 50; k++) r += f(200); checkEval(r + ":" + closed + ":" + nexts, "5000:5000:17500");
});

testCase(6, function () {
function bad() { return { [Symbol.iterator]() { return this }, next() { throw new RangeError("n") }, return() { throw new Error("never") } } }
			function f(n) { let c = 0; for (let i = 0; i < n; i++) { try { const [a] = i % 3 ? [i] : bad(); c += a } catch (e) { c += e instanceof RangeError ? 100 : -1 } } return c }
			let r = 0; for (let k = 0; k < 50; k++) r += f(300); checkEval(r, "2000000");
});

;__ce.end(undefined);
