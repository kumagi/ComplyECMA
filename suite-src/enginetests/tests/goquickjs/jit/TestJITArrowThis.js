/*---
description: go-quickjs TestJITArrowThis
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class Owner { constructor() { this.tag = "owner"; this.task = new Task(() => this.tag) } }
			class Task { constructor(f) { this.f = f; this.tag = "task" } run() { return this.f() } }
			function loop(t, n) { let s = ""; for (let i = 0; i < n; i++) s = t.run(); return s }
			const o = new Owner(); let r = ""; for (let k = 0; k < 200; k++) r = loop(o.task, 100); checkEval(r, "owner");
});

testCase(1, function () {
"use strict"; class Owner { constructor() { this.tag = "owner"; this.task = new Task(() => this.tag) } }
			class Task { constructor(f) { this.f = f; this.tag = "task" } run() { return this.f() } }
			function loop(t, n) { let s = ""; for (let i = 0; i < n; i++) s = t.run(); return s }
			const o = new Owner(); let r = ""; for (let k = 0; k < 200; k++) r = loop(o.task, 100); checkEval(r, "owner");
});

testCase(2, function () {
class Owner { constructor() { this.tag = "owner"; this.task = new Task(() => this.tag) } }
			class Task { constructor(f) { this.f = f; this.tag = "task" } run() { const v = this.f(); return v } }
			function loop(t, n) { let s = ""; for (let i = 0; i < n; i++) s = t.run(); return s }
			const o = new Owner(); let r = ""; for (let k = 0; k < 200; k++) r = loop(o.task, 100); checkEval(r, "owner");
});

testCase(3, function () {
"use strict"; class Owner { constructor() { this.tag = "owner"; this.task = new Task(() => this.tag) } }
			class Task { constructor(f) { this.f = f; this.tag = "task" } run() { const v = this.f(); return v } }
			function loop(t, n) { let s = ""; for (let i = 0; i < n; i++) s = t.run(); return s }
			const o = new Owner(); let r = ""; for (let k = 0; k < 200; k++) r = loop(o.task, 100); checkEval(r, "owner");
});

testCase(4, function () {
const o = { v: 3, mk() { return (x) => this.v + x } }
			const f = o.mk(); let s = 0; for (let i = 0; i < 20000; i++) s += f.call({ v: 100 }, i % 7); checkEval(s, "119997");
});

testCase(5, function () {
"use strict"; const o = { v: 3, mk() { return (x) => this.v + x } }
			const f = o.mk(); let s = 0; for (let i = 0; i < 20000; i++) s += f.call({ v: 100 }, i % 7); checkEval(s, "119997");
});

testCase(6, function () {
function mk(v) { return { v, f: () => this === undefined ? v : -1 } }
			let s = 0; for (let i = 0; i < 20000; i++) { const o = mk(i % 5); s += o.f() } checkEval(s, "-20000");
});

testCase(8, function () {
const o = { n: 7, mk() { const g = (k) => k === 0 ? this.n : g(k - 1); return g } }
			const g = o.mk(); let s = 0; for (let i = 0; i < 2000; i++) s += g.call({ n: 100 }, 50); checkEval(s, "14000");
});

testCase(9, function () {
"use strict"; const o = { n: 7, mk() { const g = (k) => k === 0 ? this.n : g(k - 1); return g } }
			const g = o.mk(); let s = 0; for (let i = 0; i < 2000; i++) s += g.call({ n: 100 }, 50); checkEval(s, "14000");
});

testCase(12, function () {
class Sched { constructor() { this.n = 0 } bump(x) { this.n += x; return this } hold() { return this.n }
				task() { return (w) => w === 0 ? this.hold() : this.bump(w) } }
			const sc = new Sched(), t = sc.task(); let s = 0; for (let i = 0; i < 20000; i++) { const r = t(i & 3); s += typeof r === "number" ? r : r.n } checkEval(s, "299990000");
});

testCase(13, function () {
"use strict"; class Sched { constructor() { this.n = 0 } bump(x) { this.n += x; return this } hold() { return this.n }
				task() { return (w) => w === 0 ? this.hold() : this.bump(w) } }
			const sc = new Sched(), t = sc.task(); let s = 0; for (let i = 0; i < 20000; i++) { const r = t(i & 3); s += typeof r === "number" ? r : r.n } checkEval(s, "299990000");
});

;__ce.end(undefined);
