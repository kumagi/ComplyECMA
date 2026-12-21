/*---
description: go-quickjs TestJSONStringifyReadsReplacerFirst
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = [];
		var replacer = new Proxy(["a"], {get(t, k, r) { log.push("replacer " + String(k)); return Reflect.get(t, k, r); }});
		var space = new Number(1);
		space.valueOf = function () { log.push("space"); return 2; };
		JSON.stringify({a: 1}, replacer, space) + log.join()
;
checkEval((0, eval)("var r = Proxy.revocable([], {}); r.revoke();\n\t\tvar hit = false, n = new Number(1); n.valueOf = function () { hit = true; return 1; };\n\t\ttry { JSON.stringify(1, r.proxy, n); \"no error\" } catch (e) { e.name + \",\" + hit }"), "TypeError,false");

;__ce.end(undefined);
