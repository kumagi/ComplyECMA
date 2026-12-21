/*---
description: go-quickjs TestGlobalsReadAndWrittenInPlace
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var g1 = 1; g1 = 2;
		globalThis.g2 = 1; g2 = 3; delete globalThis.g2; g2 = 4;
		var g3 = 1; Object.defineProperty(globalThis, "g4", { value: 1, writable: false, configurable: true });
		g4 = 5;
		var setterLog = []; Object.defineProperty(globalThis, "g5", { get() { return "got"; }, set(v) { setterLog.push(v); }, configurable: true });
		g5 = 6;
		var strictErr = (function () { "use strict"; try { g4 = 7; return "no"; } catch (e) { return e.constructor.name; } })();
		for (var k = 0; k < 20; k++) globalThis["filler" + k] = k;
		var sum = 0; for (var j = 0; j < 5; j++) sum += g1;
		checkEval(JSON.stringify([g1, g2, g3, g4, g5, setterLog, strictErr, sum, Object.getOwnPropertyDescriptor(globalThis, "g2").configurable]), "[2,4,1,1,\"got\",[6],\"TypeError\",10,true]");
	

;__ce.end(undefined);
