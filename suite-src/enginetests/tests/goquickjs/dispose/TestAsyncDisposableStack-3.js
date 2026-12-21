/*---
description: go-quickjs TestAsyncDisposableStack
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; var called = 0;
	  var it = { __proto__: Object.getPrototypeOf(Object.getPrototypeOf((async function* () {}).prototype)),
	    async return() { called = arguments.length + 1; return 5 } };
	  it[Symbol.asyncDispose]().then(v => { r = called + "," + v })
;
checkAsync(function () {
return r;
}, "1,undefined");

;__ce.end(undefined, $DONE);
