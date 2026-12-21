/*---
description: go-quickjs TestAsyncGeneratorYieldRejection
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var log = [];
		  async function* gen() { yield Promise.resolve(7); }
		  gen().next().then(r => log.push("v=" + r.value));
;
checkAsync(function () {
return log.join(" | ");
}, "v=7");

;__ce.end(undefined, $DONE);
