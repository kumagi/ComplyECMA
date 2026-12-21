/*---
description: go-quickjs TestWeakMapSweepsCollectedKeys
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var wm = new WeakMap(), ws = new WeakSet();
		var held = [];
		// Half the keys are kept and half are dropped, interleaved, so that a
		// sweep has to keep the right ones in the right order.
		for (var i = 0; i < 200; i++) {
			var k = {i: i};
			wm.set(k, i);
			ws.add(k);
			if (i % 2 === 0) held.push(k);
		}
;

		for (var i = 0; i < 200; i++) { var k = {}; wm.set(k, i); ws.add(k); held.push(k) }
;

		var ok = true;
		for (var i = 0; i < held.length; i++) {
			var k = held[i];
			if (!ws.has(k)) ok = false;
			if ("i" in k && wm.get(k) !== k.i) ok = false;
		}
		checkEval(ok ? "intact" : "lost", "intact");
	

;__ce.end(undefined);
