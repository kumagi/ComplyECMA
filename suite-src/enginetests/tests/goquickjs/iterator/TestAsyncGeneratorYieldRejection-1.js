/*---
description: go-quickjs TestAsyncGeneratorYieldRejection
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = [];
		  async function* gen() {
		    try { yield Promise.reject(new Error("e")); }
		    catch (x) { log.push("caught:" + x.message); yield "after"; }
		  }
		  gen().next().then(r => log.push("r1=" + String(r.value)));
;
checkAsync(function () {
return log.join(" | ");
}, "caught:e | r1=after");

;__ce.end(undefined, $DONE);
