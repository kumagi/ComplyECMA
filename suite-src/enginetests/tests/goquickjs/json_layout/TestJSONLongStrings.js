/*---
description: go-quickjs TestJSONLongStrings
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var bad = [], wide = String.fromCharCode(0x4E2D), q = String.fromCharCode(34), bs = String.fromCharCode(92);
		for (var n = 30; n < 140; n++) {
			for (var tail of ["", "x", "xy", "xyzw"]) {
				var plain = "a".repeat(n) + tail, mixed = wide + plain, end = plain + wide;
				for (var s of [plain, mixed, end, plain + q, plain + bs, plain + String.fromCharCode(10) + "b", q + plain, plain + wide + q]) {
					var w = JSON.stringify(s);
					if (JSON.parse(w) !== s) bad.push("parse " + n);
					if (JSON.parse(w + " ") !== s || JSON.parse("[" + w + "]")[0] !== s) bad.push("in text " + n);
					try { JSON.parse(w.slice(0, -1)); bad.push("no end " + n); } catch (e) { if (e.name !== "SyntaxError") bad.push(e.name); }
					var o = {}; o[s] = 1;
					if (Object.keys(JSON.parse(JSON.stringify(o)))[0] !== s) bad.push("key " + n);
				}
				try { JSON.parse(q + plain + String.fromCharCode(1) + q); bad.push("control " + n); } catch (e) { if (e.name !== "SyntaxError") bad.push(e.name); }
			}
		}
		checkEval(bad.length + (bad.length ? bad.slice(0, 4).join() : ""), "0");

;__ce.end(undefined);
