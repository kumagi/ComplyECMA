/*---
description: go-quickjs TestIndexOrderWithAttributes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const out = [];
		const a = [0, 1, 2, 3]; Object.defineProperty(a, 1, {get() { return 9 }, enumerable: true});
		out.push(Reflect.ownKeys(a).join());
		const b = [0, 1, 2]; Object.defineProperty(b, 0, {value: 5, writable: false, enumerable: true, configurable: true}); b.x = 1; b[10] = 1;
		out.push(Reflect.ownKeys(b).join());
		const k = []; for (const i in a) k.push(i); out.push(k.join());
		out.push(JSON.stringify(Object.assign({}, a)));
		const c = [1,2,3]; Object.defineProperty(c, 2, {get() { return 1 }}); c.length = 5; c[3] = 1; out.push(Reflect.ownKeys(c).join());
		checkEval(out.join(" | "), "0,1,2,3,length | 0,1,2,10,length,x | 0,1,2,3 | {\"0\":0,\"1\":9,\"2\":2,\"3\":3} | 0,1,2,3,length");

;__ce.end(undefined);
