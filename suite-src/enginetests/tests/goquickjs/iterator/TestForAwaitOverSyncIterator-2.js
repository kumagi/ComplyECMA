/*---
description: go-quickjs TestForAwaitOverSyncIterator
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = [];
		  async function* g() {
		    yield* {
		      [Symbol.asyncIterator]: false,
		      [Symbol.iterator]() { log.push("sync"); throw new Error("sync"); },
		    };
		  }
		  g().next().then(() => log.push("ok"), v => log.push("rej:" + v.constructor.name));
;
checkAsync(function () {
return log.join(" | ");
}, "rej:TypeError");

;__ce.end(undefined, $DONE);
