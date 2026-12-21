/*---
description: go-quickjs TestLazyGlobalsAreDataProperties
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		const show = d => d ? ["value" in d, typeof d.value, d.writable, d.enumerable, d.configurable, typeof d.get].join(" ") : "none";
		const out = [];
		out.push(show(Reflect.getOwnPropertyDescriptor(new Proxy(globalThis, {}), "Temporal")));
		out.push(show(Object.getOwnPropertyDescriptor(globalThis, "Intl")));
		out.push(typeof globalThis.__lookupGetter__("Intl"));
		out.push(show(Object.getOwnPropertyDescriptors(globalThis).Temporal));
		checkEval(out.join(" | "), "true object true false true undefined | true object true false true undefined | undefined | true object true false true undefined");

;__ce.end(undefined);
