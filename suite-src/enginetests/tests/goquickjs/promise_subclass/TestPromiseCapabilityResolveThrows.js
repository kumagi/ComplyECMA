/*---
description: go-quickjs TestPromiseCapabilityResolveThrows
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var n = 0, log = []; class P extends Promise { constructor(ex) { super((res, rej) => ex(v => { if (n++ && false) throw new Error('res'); res(v) }, e => { log.push('reject ' + (e && e.message)); if (true) throw new Error('rej'); rej(e) })) } } new P(r => r(1)).then(() => { throw new Error('h') })
;
checkAsync(function () {
return log.join();
}, "reject h");

;__ce.end(undefined, $DONE);
