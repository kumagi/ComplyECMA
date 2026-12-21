/*---
description: go-quickjs TestSuspendedFrameState
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var log = [];
		async function f() {
			try { await null; throw new Error("x"); } catch (e) { log.push("caught " + e.message); }
		}
		f();
		function h() { let a = 1, b = 2, c = 3; try { a++; } catch (e) {} return a + b + c; }
		h();
		Promise.resolve().then(() => log.push("then"));
;
checkAsync(function () {
return log.join();
}, "caught x,then");

;__ce.end(undefined, $DONE);
