/*---
description: go-quickjs TestJSONStringsAtEveryOffset
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

	function ref(s) {
		var out = '"';
		for (var i = 0; i < s.length; i++) {
			var c = s.charCodeAt(i);
			if (c === 34) out += '\\"';
			else if (c === 92) out += '\\\\';
			else if (c === 8) out += '\\b';
			else if (c === 12) out += '\\f';
			else if (c === 10) out += '\\n';
			else if (c === 13) out += '\\r';
			else if (c === 9) out += '\\t';
			else if (c < 32) out += '\\' + 'u00' + (c < 16 ? "0" : "") + c.toString(16);
			else if (c >= 0xD800 && c <= 0xDBFF) {
				var d = s.charCodeAt(i + 1);
				if (d >= 0xDC00 && d <= 0xDFFF) { out += s[i] + s[i + 1]; i++; }
				else out += '\\' + 'u' + c.toString(16);
			}
			else if (c >= 0xDC00 && c <= 0xDFFF) out += '\\' + 'u' + c.toString(16);
			else out += s[i];
		}
		return out + '"';
	}
	var bad = [];
	var chars = [[34], [92], [10], [1], [31], [32], [127], [128], [0xE9], [0x7FF], [0x800], [0x4E2D], [0xD7FF], [0xE000],
		[0xFFFD], [0xFFFF], [0xD83D, 0xDE00], [0xD83D], [0xDE00], [0xDE00, 0xD83D]];
	for (var c of chars) {
		var ch = String.fromCharCode.apply(null, c);
		for (var before = 0; before < 18; before++)
			for (var after = 0; after < 18; after += 3) {
				var s = "a".repeat(before) + ch + "b".repeat(after);
				var w = JSON.stringify(s);
				if (w !== ref(s) || w.length !== ref(s).length) bad.push("write " + c + " " + before + " " + after);
				if (JSON.parse(w) !== s) bad.push("parse " + c + " " + before + " " + after);
				var o = {};
				o[s] = s;
				var kw = JSON.stringify(o);
				if (kw !== "{" + ref(s) + ":" + ref(s) + "}" || kw.length !== 3 + 2 * ref(s).length) bad.push("key " + c + " " + before + " " + after);
				var p = JSON.parse(kw);
				if (Object.keys(p)[0] !== s || p[s] !== s) bad.push("parse key " + c + " " + before + " " + after);
				var wa = JSON.stringify([s, s]), slice = wa.slice(1, 1 + ref(s).length);
				if (slice !== ref(s) || wa[wa.length - 1] !== "]" || wa.charCodeAt(1 + ref(s).length) !== 44) bad.push("slice " + c);
			}
	}
	checkEval(bad.length + (bad.length ? ": " + bad.slice(0, 5).join("; ") : ""), "0");
	

;__ce.end(undefined);
