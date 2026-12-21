/*---
description: go-quickjs TestAsyncGeneratorQueue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var log = []
		var it = (async function* () { yield await "a" })()
		it.next().then(v => log.push("1:" + v.value + "," + v.done))
		it.next().then(v => log.push("2:" + v.value + "," + v.done))
		it.next().then(v => log.push("3:" + v.value + "," + v.done))
		Promise.resolve().then(() => Promise.resolve()).then(() => Promise.resolve())
		  .then(() => { r = log.join(" | ") })
;
checkAsync(function () {
return r;
}, "1:a,false | 2:undefined,true | 3:undefined,true");

;__ce.end(undefined, $DONE);
