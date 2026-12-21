/*---
description: go-quickjs TestLookupsOfObjectsWithManyProperties
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
		var out = [];
		var o = {}; for (var i = 0; i < 20; i++) o["k" + i] = i;
		var P = Object.create(o), c = Object.create(P);
		out.push(c.missing, "missing" in c);
		o.missing = "added"; out.push(c.missing, "missing" in c);
		delete o.missing; out.push(c.missing);
		o.missing = "again"; out.push(c.missing);
		delete o.k3; out.push(o.k3, c.k3); o.k3 = "new"; out.push(o.k3, Object.keys(o).pop());
		Object.defineProperty(o, "k5", { get() { return "getter"; } }); out.push(c.k5);
		var log = []; Object.defineProperty(o, "s", { set(v) { log.push(v); }, configurable: true });
		c.s = 1; out.push(log.join(), Object.hasOwn(c, "s"));
		delete o.s; c.s = 2; out.push(log.join(), c.s, Object.hasOwn(c, "s"));
		return JSON.stringify(out);
	})(), "[null,false,\"added\",true,null,\"again\",null,null,\"new\",\"k3\",\"getter\",\"1\",false,\"1\",2,true]");

;__ce.end(undefined);
