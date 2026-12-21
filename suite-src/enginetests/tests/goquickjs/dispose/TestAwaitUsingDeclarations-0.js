/*---
description: go-quickjs TestAwaitUsingDeclarations
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; var log = [];
	  (async () => {
	    { await using a = {async [Symbol.asyncDispose]() { await null; log.push("a") }}, b = null; log.push("body") }
	    log.push("after");
	  })().then(() => { r = log.join() })
;
checkAsync(function () {
return r;
}, "body,a,after");

;__ce.end(undefined, $DONE);
