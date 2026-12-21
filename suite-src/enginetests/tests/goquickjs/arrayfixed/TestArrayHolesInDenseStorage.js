/*---
description: go-quickjs TestArrayHolesInDenseStorage
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const out = [];
		const t = (name, f) => { try { out.push(name + ": " + f()) } catch (e) { out.push(name + ": " + e.constructor.name) } };
		t("ctor", () => { const a = new Array(5000); return a.length + " " + (0 in a) + " " + Object.keys(a).length + " " + a.indexOf(undefined) + " " + a.includes(undefined) });
		t("ctor write", () => { const a = new Array(5000); a[4999] = 1; a[7] = 2; return Object.keys(a).join() + " " + a.length });
		t("ctor call", () => { const a = Array(3000); return a.length + " " + (2999 in a) });
		t("ctor forEach", () => { const a = new Array(2000); a[5] = 1; let n = 0; a.forEach(() => n++); return n });
		t("ctor json", () => JSON.stringify(new Array(1100)).length);
		t("ctor join", () => new Array(1500).join("-").length);
		t("ctor big", () => { const a = new Array(70000); a[69999] = 3; return a.length + " " + Object.keys(a).join() });
		t("ctor huge", () => { const a = new Array(2 ** 32 - 1); return a.length + " " + (0 in a) });
		t("ctor proto index", () => { Array.prototype[3] = "p"; try { const a = new Array(2000); return a[3] + " " + (3 in a) + " " + a.hasOwnProperty(3) } finally { delete Array.prototype[3] } });
		t("double", () => { const a = []; for (let i = 0; i < 2000; i++) a.push(i); a.length = 4000; return (1999 in a) + " " + (2000 in a) + " " + (3999 in a) + " " + Object.keys(a).length + " " + a.length });
		t("double write", () => { const a = []; for (let i = 0; i < 2000; i++) a.push(i); a.length = 4000; a[3999] = "z"; a[2500] = "y"; return Object.keys(a).length + " " + a[2500] + a[3999] + " " + a.lastIndexOf("z") });
		t("triple", () => { const a = []; for (let i = 0; i < 2000; i++) a.push(i); a.length = 7000; return (5000 in a) + " " + Object.keys(a).length + " " + a.length });
		t("shrink after", () => { const a = Array.from({length: 2000}, (_, i) => i); a.length = 4000; a.length = 10; return a.length + " " + Object.keys(a).length });
		t("vector", () => { let s = Array.from({length: 1500}, (_, i) => i); for (let k = 0; k < 3; k++) { s = s.slice(); s.length = s.length * 2; } return s.length + " " + Object.keys(s).length + " " + (s[1499]) + " " + (1500 in s) });
		t("sort holes", () => { const a = new Array(1200); a[3] = 2; a[1] = 1; a.sort(); return a[0] + " " + a[1] + " " + (2 in a) + " " + a.length });
		t("frozen", () => { const a = new Array(1100); Object.freeze(a); try { "use strict"; a[0] = 1 } catch (e) { return e.constructor.name } return (0 in a) });
		checkEval(out.join("\n"), "ctor: 5000 false 0 -1 true\nctor write: 7,4999 5000\nctor call: 3000 false\nctor forEach: 1\nctor json: 5501\nctor join: 1499\nctor big: 70000 69999\nctor huge: 4294967295 false\nctor proto index: p true false\ndouble: true false false 2000 4000\ndouble write: 2002 yz 3999\ntriple: false 2000 7000\nshrink after: 10 10\nvector: 12000 1500 1499 false\nsort holes: 1 2 false 1200\nfrozen: false");

;__ce.end(undefined);
