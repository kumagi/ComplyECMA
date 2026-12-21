/*---
description: go-quickjs TestGlobalUpdatesForEffect
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var gu = 0, calls = 0, go1 = { valueOf() { calls++; return 5; } };
		for (var gk = 0; gk < 3; gk++) gu += 2;
		(function () { for (gv = 0; gv < 4; gv++) gu--; gw = go1; gw++; gx = 1; gx *= 3; })();
		var err = (function () { "use strict"; try { undeclaredGlobal++; } catch (e) { return e.constructor.name; } })();
		checkEval(JSON.stringify([gu, gk, gv, gw, calls, gx, err]), "[2,3,4,6,1,3,\"ReferenceError\"]");
	

;__ce.end(undefined);
