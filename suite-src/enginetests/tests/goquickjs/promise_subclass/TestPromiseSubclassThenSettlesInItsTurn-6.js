/*---
description: go-quickjs TestPromiseSubclassThenSettlesInItsTurn
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = []; class P extends Promise {} (async () => { await P.resolve(1); log.push("await P") })(); (async () => { await Promise.resolve(1); log.push("await I") })(); Promise.resolve().then(() => log.push("a")).then(() => log.push("b")).then(() => log.push("c"))
;
checkAsync(function () {
return log.join();
}, "await I,a,b,await P,c");

;__ce.end(undefined, $DONE);
