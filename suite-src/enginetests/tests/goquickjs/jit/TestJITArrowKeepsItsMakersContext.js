/*---
description: go-quickjs TestJITArrowKeepsItsMakersContext
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class P { m() { return 1 } }
class H extends P {
	viaEval() { let s = 0; for (let i = 0; i < 2000; i++) s += (() => eval("super.m()"))(); return s }
	viaNested() { const k = () => () => super.m(); let s = 0; for (let i = 0; i < 2000; i++) s += k()(); return s }
}
function F() {
	let e = 0, n = 0
	for (let i = 0; i < 2000; i++) if ((() => eval("new.target"))() === F) e++
	const k = () => () => new.target
	for (let i = 0; i < 2000; i++) if (k()() === F) n++
	this.e = e; this.n = n
}
const h = new H(), f = new F();
checkEval([h.viaEval(), h.viaNested(), f.e, f.n].join(), "2000,2000,2000,2000");

;__ce.end(undefined);
