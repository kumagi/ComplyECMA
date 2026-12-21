/*---
description: go-quickjs TestOperatorsWithALocalOnTheRight
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
		var log = [], s = "x", n = 3, big = 2n;
		var l = { valueOf() { log.push("l"); return 10; } }, r = { valueOf() { log.push("r"); return 4; } };
		var out = [(1 + 1) + s, (2 * 2) - n, (log.length >= 0 ? l : 0) * r, (5n * 5n) + big, [1] + n];
		try { (1 + 1) * big; } catch (e) { out.push(e.constructor.name); }
		out.push(log.join(""));
		return JSON.stringify(out, (k, v) => typeof v === "bigint" ? String(v) + "n" : v);
	})(), "[\"2x\",1,40,\"27n\",\"13\",\"TypeError\",\"lr\"]");

;__ce.end(undefined);
