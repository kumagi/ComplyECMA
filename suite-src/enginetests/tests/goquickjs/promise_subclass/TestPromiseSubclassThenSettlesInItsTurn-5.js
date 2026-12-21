/*---
description: go-quickjs TestPromiseSubclassThenSettlesInItsTurn
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = []; class P extends Promise {} var res; var p = new P(r => res = r); p.then(v => log.push("P" + v)); var q = Promise.resolve().then(() => log.push("I")); res(5); log.push(p.then(() => {}) instanceof P)
;
checkAsync(function () {
return log.join();
}, "true,I,P5");

;__ce.end(undefined, $DONE);
