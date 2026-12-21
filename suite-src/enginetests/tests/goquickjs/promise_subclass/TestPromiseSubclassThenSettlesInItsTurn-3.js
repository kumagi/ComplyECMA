/*---
description: go-quickjs TestPromiseSubclassThenSettlesInItsTurn
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = []; class P extends Promise {} var p = P.resolve(0), q = Promise.resolve(0); for (var i = 0; i < 4; i++) { p = p.then(v => v + 1); q = q.then(v => v + 1) } p.then(v => log.push("P" + v)); q.then(v => log.push("I" + v))
;
checkAsync(function () {
return log.join();
}, "P4,I4");

;__ce.end(undefined, $DONE);
