/*---
description: go-quickjs TestReadingKeysKeepsNothing
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var o = {present: 1}
;

		let found = 0;
		for (let i = 0; i < 2e6; i++) {
			const k = "key_" + i + "_padding_padding_padding";
			if (o[k] !== undefined || k in o || o.hasOwnProperty(k) || Object.hasOwn(o, k)) found++;
			delete o[k];
			if (o[Symbol()] !== undefined) found++;
		}
		checkEval(found, "0");

;__ce.end(undefined);
