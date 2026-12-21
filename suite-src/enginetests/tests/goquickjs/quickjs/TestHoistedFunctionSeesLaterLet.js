/*---
description: go-quickjs TestHoistedFunctionSeesLaterLet
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		function f() { return later; }
		let later = "bound";
		checkEval(f(), "bound");

;__ce.end(undefined);
