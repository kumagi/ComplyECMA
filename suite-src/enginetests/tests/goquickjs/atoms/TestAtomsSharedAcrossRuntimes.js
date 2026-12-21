/*---
description: go-quickjs TestAtomsSharedAcrossRuntimes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var o = { length: 1, prototype: 2, zzOwnName: 3, 4: "four", "04": "lead", 4294967295: "big" };
		var s = Symbol("mine"), t = Symbol.for("shared"); o[s] = "sym"; o[t] = "for"; o[Symbol.iterator] = "it";
		var keys = Reflect.ownKeys(o).map(String);
		var copy = JSON.parse(JSON.stringify({ zzOwnName: 1, toString: 2, valueOf: 3, nested: { length: 4 } }));
		checkEval([keys.join(), Object.keys(copy).join(), JSON.stringify(copy), Object.getOwnPropertyNames(Math).length,
		 o[s], o[t], o[Symbol.iterator], o.zzOwnName, o["4"], o["04"], o[4294967295],
		 Object.getOwnPropertyNames(Array.prototype).includes("flatMap"), typeof Math.sumPrecise].join("|"), "4,length,prototype,zzOwnName,04,4294967295,Symbol(mine),Symbol(shared),Symbol(Symbol.iterator)|zzOwnName,toString,valueOf,nested|{\"zzOwnName\":1,\"toString\":2,\"valueOf\":3,\"nested\":{\"length\":4}}|45|sym|for|it|3|four|lead|big|true|function");

;__ce.end(undefined);
