/*---
description: go-quickjs TestWithGCYield
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((() => {
		let keep = [], sum = 0;
		for (let i = 0; i < 300000; i++) {
			const o = {i, s: "x" + i, a: [i, i + 1]};
			if (i % 64 == 0) keep.push(o);
			sum += o.a[1] - o.i;
		}
		return sum + ":" + keep.length;
	})(), "300000:4688");

;__ce.end(undefined);
