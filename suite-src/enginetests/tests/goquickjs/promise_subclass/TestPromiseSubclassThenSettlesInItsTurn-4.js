/*---
description: go-quickjs TestPromiseSubclassThenSettlesInItsTurn
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = []; class P extends Promise {} P.reject(new RangeError("r")).then(v => v).then(null, e => log.push("P " + e.name)); Promise.reject(new RangeError("r")).then(v => v).then(null, e => log.push("I " + e.name))
;
checkAsync(function () {
return log.join();
}, "P RangeError,I RangeError");

;__ce.end(undefined, $DONE);
