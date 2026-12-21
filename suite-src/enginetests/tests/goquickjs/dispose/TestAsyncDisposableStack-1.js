/*---
description: go-quickjs TestAsyncDisposableStack
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; var s = new AsyncDisposableStack();
	  s.defer(() => Promise.reject(1)); s.defer(async () => { throw 2 });
	  s.disposeAsync().catch(e => { r = [e.constructor.name, e.error, e.suppressed].join() })
;
checkAsync(function () {
return r;
}, "SuppressedError,1,2");

;__ce.end(undefined, $DONE);
