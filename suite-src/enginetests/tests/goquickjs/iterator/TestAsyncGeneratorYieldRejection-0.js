/*---
description: go-quickjs TestAsyncGeneratorYieldRejection
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = [];
		  async function* gen() { yield Promise.reject(new Error("e")); yield "unreachable"; }
		  var it = gen();
		  it.next().then(() => log.push("resolved"), e => {
		    log.push("rejected:" + e.message);
		    it.next().then(r => log.push("done=" + r.done + " value=" + String(r.value)));
		  });
;
checkAsync(function () {
return log.join(" | ");
}, "rejected:e | done=true value=undefined");

;__ce.end(undefined, $DONE);
