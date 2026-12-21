/*---
description: go-quickjs TestSmallArrayStorage
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var bad = [];
		for (var n = 0; n <= 20; n++) {
			var src = [];
			for (var i = 0; i < n; i++) src.push(i * 3);
			var a = eval("[" + src.join(",") + "]"), b = eval("[" + src.join(",") + "]");
			for (var i = 0; i < 5; i++) a.push(-i);
			a.length = n + 2; a.unshift("u");
			var want = ["u"].concat(src, [0, -1]);
			if (a.join() !== want.join() || a.length !== n + 3 || b.join() !== src.join() || b === a) bad.push(n);
		}
		checkEval(bad.length ? bad.join() : "ok", "ok");

;__ce.end(undefined);
