/*---
description: go-quickjs TestPromiseSubclassThenSettlesInItsTurn
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = []; class P extends Promise {} P.reject(1).catch(v => v).then(() => log.push("P")); Promise.reject(1).catch(v => v).then(() => log.push("I"))
;
checkAsync(function () {
return log.join();
}, "P,I");

;__ce.end(undefined, $DONE);
