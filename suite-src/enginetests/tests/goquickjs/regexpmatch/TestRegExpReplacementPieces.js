/*---
description: go-quickjs TestRegExpReplacementPieces
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var results = [];
		for (var n of [1, 3, 31, 100]) {
			var s = "a\uDE00".repeat(n);
			var out = s.replace(/a(?<opt>b)?(\uDE00)/g, "\uD83D$<opt>$2");
			results.push(out === "😀".repeat(n) && out.length === 2*n);
		}
		var text = "東京=12、大阪=34".replace(/(\D{2})=(\d+)/g, "【$2→$1】");
		results.push(text, text.length, "😀".replace(/(.)(.)/, "$1$2") === "😀");
		checkEval(results.join("|"), "true|true|true|true|【12→東京】、【34→大阪】|15|true");

;__ce.end(undefined);
