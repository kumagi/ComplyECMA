/*---
description: go-quickjs TestTypedArrayIterableSources
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var src = [], out = []
		for (let i = 0; i < 5e6; i++) src.push(i / 2)
		for (const make of [() => new Float64Array(src), () => Float64Array.from(src),
				() => new Float64Array(src.values())]) {
			const a = make()
			let same = a.length === src.length
			for (let i = 0; same && i < src.length; i++) same = a[i] === src[i]
			out.push(a.length + " " + same)
		}
		checkEval(out.join(), "5000000 true,5000000 true,5000000 true");

;__ce.end(undefined);
