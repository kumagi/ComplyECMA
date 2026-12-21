/*---
description: go-quickjs TestAsyncGeneratorQueue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var log = []
		var it = (async function* () { yield 1; yield 2; yield 3 })()
		it.next().then(v => log.push(v.value))
		it.next().then(v => log.push(v.value))
		it.next().then(v => log.push(v.value))
		Promise.resolve().then(() => Promise.resolve()).then(() => Promise.resolve())
		  .then(() => { r = log.join(",") })
;
checkAsync(function () {
return r;
}, "1,2,3");

;__ce.end(undefined, $DONE);
