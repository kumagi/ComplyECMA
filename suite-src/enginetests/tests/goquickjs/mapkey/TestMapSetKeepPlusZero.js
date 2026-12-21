/*---
description: go-quickjs TestMapSetKeepPlusZero
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
const z = (v) => Object.is(v, -0) ? "-0" : String(v);
		checkEval([z([...new Map().set(-0, 1).keys()][0]), z([...new Map([[-0, 1]]).keys()][0]),
		 z([...new Set().add(-0)][0]), z([...new Set([-0])][0]),
		 (() => { let k; new Map([[-0, 1]]).forEach((v, key) => k = key); return z(k) })(),
		 z([...new Set([-0]).entries()][0][0]),
		 z([...new Set([1]).symmetricDifference(new Set([-0]))][1]),
		 z(new Map([[1, -0]]).get(1)), new Map([[0, "x"]]).get(-0)].join(), "0,0,0,0,0,0,0,-0,x");

;__ce.end(undefined);
