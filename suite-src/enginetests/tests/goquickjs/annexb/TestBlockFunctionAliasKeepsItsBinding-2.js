/*---
description: go-quickjs TestBlockFunctionAliasKeepsItsBinding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
let c = 5
		  { function ref(x) { return x + c } var r = ref(1) }
		  checkEval(String(r) + "," + c, "6,5");

;__ce.end(undefined);
