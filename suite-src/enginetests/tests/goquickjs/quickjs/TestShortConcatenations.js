/*---
description: go-quickjs TestShortConcatenations
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var bad = [];
		for (var n = 1; n < 80; n++) for (var k = 0; k <= n; k += 7) {
			var a = "x".repeat(k), b = "y".repeat(n - k), s = a + b;
			if (s !== [a, b].join("") || s.length !== n || s.charCodeAt(n - 1) !== (n > k ? 121 : 120)) bad.push(n + "/" + k);
			var w = "é".repeat(k >> 1), v = "語".repeat((n - k) >> 2), u = w + v;
			if (u !== [w, v].join("") || u.length !== w.length + v.length) bad.push("u" + n);
		}
		var hi = String.fromCharCode(0xD83D), lo = String.fromCharCode(0xDE00);
		for (var n = 0; n < 70; n += 3) {
			var j = "z".repeat(n) + hi + (lo + "z");
			if (j.length !== n + 3 || j.codePointAt(n) !== 0x1F600 || j !== "z".repeat(n) + String.fromCodePoint(0x1F600) + "z") bad.push("s" + n);
		}
		checkEval(bad.length ? bad.join() : "ok", "ok");

;__ce.end(undefined);
