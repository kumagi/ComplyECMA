/*---
description: go-quickjs TestRepeatConvertsAWrapper
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const events = [], boxed = new String("unused")
		boxed[Symbol.toPrimitive] = hint => { events.push(hint); return "xy" }
		const plain = new String("ab")
		const count = {valueOf() { events.push("count"); return 2 }}
		;checkEval([boxed.repeat(count), plain.repeat(2), String.prototype.valueOf.call(boxed), ...events].join("|"), "xyxy|abab|unused|string|count");

;__ce.end(undefined);
