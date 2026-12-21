/*---
description: go-quickjs TestForAwaitOverSyncIterator
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = [];
		  function* g() { try { yield Promise.reject("r"); } finally { log.push("finally"); } }
		  (async () => {
		    try { for await (const x of g()); } catch (e) { log.push("caught:" + e); }
		  })();
;
checkAsync(function () {
return log.join(" | ");
}, "finally | caught:r");

;__ce.end(undefined, $DONE);
