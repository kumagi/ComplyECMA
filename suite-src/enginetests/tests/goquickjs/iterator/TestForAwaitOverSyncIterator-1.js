/*---
description: go-quickjs TestForAwaitOverSyncIterator
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = [];
		  (async () => {
		    for await (const x of [Promise.resolve(1), 2]) log.push("x=" + x);
		  })();
;
checkAsync(function () {
return log.join(" | ");
}, "x=1 | x=2");

;__ce.end(undefined, $DONE);
