/*---
description: go-quickjs TestAwaitUsingDeclarations
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; var same = true;
	  async function f() { x: { if (true) break x; await using _ = null } r = same }
	  f(); same = false
;
checkAsync(function () {
return r;
}, "true");

;__ce.end(undefined, $DONE);
