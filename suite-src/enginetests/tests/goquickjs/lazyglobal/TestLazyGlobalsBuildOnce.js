/*---
description: go-quickjs TestLazyGlobalsBuildOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		const first = Object.getOwnPropertyDescriptor(globalThis, "Intl").value, second = Reflect.get(globalThis, "Intl");
		const o = Object.create(globalThis);
		o.Temporal = 7;
		checkEval([first === second, first === Intl, typeof NumberFormat, typeof Collator,
		 o.Temporal, Object.hasOwn(o, "Temporal"), typeof Temporal].join(), "true,true,undefined,undefined,7,true,object");

;__ce.end(undefined);
