/*---
description: go-quickjs TestAsyncDisposableStack
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = []; var r = ""; var s = new AsyncDisposableStack();
	  s.use({[Symbol.dispose]() { log.push("sync") }});
	  s.defer(async () => { await null; log.push("async") });
	  s.disposeAsync().then(() => { r = log.join() + "|" + s.disposed })
;
checkAsync(function () {
return r;
}, "async,sync|true");

;__ce.end(undefined, $DONE);
