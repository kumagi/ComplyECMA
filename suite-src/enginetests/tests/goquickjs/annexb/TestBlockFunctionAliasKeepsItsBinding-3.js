/*---
description: go-quickjs TestBlockFunctionAliasKeepsItsBinding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
{ function ref() { return 1 } }
		  checkEval(String(typeof globalThis.ref), "function");

;__ce.end(undefined);
