/*---
description: go-quickjs TestFixedArraysStayFixed
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const out = [];
		const t = (name, f) => { try { out.push(name + ": " + f()) } catch (e) { out.push(name + ": " + e.constructor.name) } };
		const ro = (a) => Object.defineProperty(a, "length", {writable: false});
		t("len-ro sparse", () => { const a = ro([1,2,3]); a[5000] = 4; return a.length + " " + (5000 in a); });
		t("len-ro next", () => { const a = ro([1,2,3]); a[3] = 4; return a.length + " " + (3 in a); });
		t("len-ro strict", () => { "use strict"; const a = ro([1,2,3]); a[3] = 4; return a.length; });
		t("len-ro loop", () => { const a = ro([1,2]); for (let i = 0; i < 5; i++) a[i] = 9; return JSON.stringify(a); });
		t("len-ro Reflect.set", () => { const a = ro([1]); return Reflect.set(a, 1, 5) + " " + Reflect.set(a, 0, 5); });
		t("pe hole", () => { const a = [1,,3]; Object.preventExtensions(a); a[1] = 2; return (1 in a) + " " + a.length; });
		t("pe grow", () => { const a = [1,2]; Object.preventExtensions(a); a[2] = 3; return (2 in a) + " " + a.length; });
		t("pe length", () => { const a = [1,2]; Object.preventExtensions(a); a.length = 5; a[4] = 1; return a.length + " " + (4 in a); });
		t("pe strict hole", () => { "use strict"; const a = [1,,3]; Object.preventExtensions(a); a[1] = 2; return a[1]; });
		t("pe loop", () => { const a = [1,,3]; Object.preventExtensions(a); for (let i = 0; i < 5; i++) a[i] = i; return JSON.stringify(a); });
		t("pe Reflect.set", () => { const a = [1,,3]; Object.preventExtensions(a); return Reflect.set(a, 1, 5) + " " + Reflect.set(a, 0, 5); });
		t("pe arguments", () => { function f(a) { Object.preventExtensions(arguments); arguments[1] = 1; return 1 in arguments; } return f(1); });
		t("sealed", () => { const a = Object.seal([1,,3]); a[1] = 1; a[0] = 7; return JSON.stringify(a); });
		checkEval(out.join("\n"), "len-ro sparse: 3 false\nlen-ro next: 3 false\nlen-ro strict: TypeError\nlen-ro loop: [9,9]\nlen-ro Reflect.set: false true\npe hole: false 3\npe grow: false 2\npe length: 5 false\npe strict hole: TypeError\npe loop: [0,null,2]\npe Reflect.set: false true\npe arguments: false\nsealed: [7,null,3]");

;__ce.end(undefined);
