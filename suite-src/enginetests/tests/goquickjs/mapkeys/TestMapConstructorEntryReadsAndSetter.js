/*---
description: go-quickjs TestMapConstructorEntryReadsAndSetter
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var pair = ["before", 1]
		Object.defineProperty(pair, 0, {get() { pair[1] = 7; return "key" }})
		var direct = new Map([pair])
		var calls = []
		class Custom extends Map {
			set(k, v) { calls.push(k + v); return super.set(k, v + 1) }
		}
		var custom = new Custom([["key", 2], pair]);
		checkEval([direct.get("key"), custom.get("key"), ...calls].join(), "7,8,key2,key7");

;__ce.end(undefined);
