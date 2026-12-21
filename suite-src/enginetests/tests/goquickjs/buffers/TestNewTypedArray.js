/*---
description: go-quickjs TestNewTypedArray
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
(a) => {
		const before = a.constructor.name + " " + a.length + " [" + Array.from(a).join(",") + "]";
		a[1] = typeof a[1] === "bigint" ? 40n : 2.5;
		return before;
	}
;
checkEval((a) => { "use strict"; try { a[0] = 5; return "wrote" } catch (e) { return e.name } }, "(a) => { \"use strict\"; try { a[0] = 5; return \"wrote\" } catch (e) { return e.name } }");

;__ce.end(undefined);
