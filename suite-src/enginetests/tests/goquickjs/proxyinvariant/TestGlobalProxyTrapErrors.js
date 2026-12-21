/*---
description: go-quickjs TestGlobalProxyTrapErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const log = [];
		Object.setPrototypeOf(globalThis, new Proxy(Object.getPrototypeOf(globalThis), {
			has(t, k) { if (k === "boom") throw "boom"; if (k.startsWith?.("q")) log.push("has " + k); return k === "qfound" || Reflect.has(t, k) },
			get(t, k, r) { if (k.startsWith?.("q")) log.push("get " + k); return k === "qfound" ? 5 : Reflect.get(t, k, r) },
		}));
		const run = (s) => { log.length = 0; let r; try { r = (0, eval)(s) } catch (e) { r = "threw " + (e.name || e) } return r + " (" + log.join(", ") + ")" };
		checkEval([run("boom"), run("typeof boom"), run("qfound"), run("qmissing"), run("typeof qfound"), run("typeof qmissing")].join(" | "), "threw boom () | threw boom () | 5 (has qfound, get qfound) | threw ReferenceError (has qmissing) | number (has qfound, get qfound) | undefined (has qmissing)");

;__ce.end(undefined);
